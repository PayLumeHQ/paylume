#![no_std]
#![allow(deprecated)]

use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Address, BytesN, Env, String};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Plan {
    pub merchant: Address,
    pub price: i128,
    pub billing_interval: u64,
    pub asset: String,
    pub metadata_hash: BytesN<32>,
    pub active: bool,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Subscription {
    pub customer: Address,
    pub plan_id: BytesN<32>,
    pub next_billing_timestamp: u64,
    pub active: bool,
}

#[contracttype]
pub enum DataKey {
    Plan(BytesN<32>),
    Subscription(BytesN<32>, Address),
}

#[contract]
pub struct SubscriptionManager;

#[contractimpl]
impl SubscriptionManager {
    pub fn create_plan(env: Env, plan_id: BytesN<32>, merchant: Address, price: i128, billing_interval: u64, asset: String, metadata_hash: BytesN<32>) {
        merchant.require_auth();
        let plan = Plan { merchant: merchant.clone(), price, billing_interval, asset, metadata_hash, active: true };
        env.storage().persistent().set(&DataKey::Plan(plan_id.clone()), &plan);
        env.events().publish((symbol_short!("plan"), merchant), plan_id);
    }

    pub fn subscribe(env: Env, plan_id: BytesN<32>, customer: Address) {
        customer.require_auth();
        let plan: Plan = env.storage().persistent().get(&DataKey::Plan(plan_id.clone())).unwrap();
        if !plan.active {
            panic!("inactive plan");
        }
        let sub = Subscription { customer: customer.clone(), plan_id: plan_id.clone(), next_billing_timestamp: env.ledger().timestamp() + plan.billing_interval, active: true };
        env.storage().persistent().set(&DataKey::Subscription(plan_id.clone(), customer.clone()), &sub);
        env.events().publish((symbol_short!("sub"), customer), plan_id);
    }

    pub fn record_renewal(env: Env, plan_id: BytesN<32>, customer: Address) {
        customer.require_auth();
        let plan: Plan = env.storage().persistent().get(&DataKey::Plan(plan_id.clone())).unwrap();
        let mut sub: Subscription = env.storage().persistent().get(&DataKey::Subscription(plan_id.clone(), customer.clone())).unwrap();
        sub.next_billing_timestamp = env.ledger().timestamp() + plan.billing_interval;
        env.storage().persistent().set(&DataKey::Subscription(plan_id.clone(), customer.clone()), &sub);
        env.events().publish((symbol_short!("renew"), customer), plan_id);
    }

    pub fn cancel(env: Env, plan_id: BytesN<32>, customer: Address) {
        customer.require_auth();
        let mut sub: Subscription = env.storage().persistent().get(&DataKey::Subscription(plan_id.clone(), customer.clone())).unwrap();
        sub.active = false;
        env.storage().persistent().set(&DataKey::Subscription(plan_id.clone(), customer.clone()), &sub);
        env.events().publish((symbol_short!("cancel"), customer), plan_id);
    }

    pub fn set_plan_active(env: Env, plan_id: BytesN<32>, merchant: Address, active: bool) {
        merchant.require_auth();
        let mut plan: Plan = env.storage().persistent().get(&DataKey::Plan(plan_id.clone())).unwrap();
        if plan.merchant != merchant {
            panic!("merchant mismatch");
        }
        plan.active = active;
        env.storage().persistent().set(&DataKey::Plan(plan_id.clone()), &plan);
        env.events().publish((symbol_short!("active"), merchant), (plan_id, active));
    }

    pub fn get_plan(env: Env, plan_id: BytesN<32>) -> Option<Plan> {
        env.storage().persistent().get(&DataKey::Plan(plan_id))
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::{Address as _, BytesN as _};

    #[test]
    fn creates_subscription() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register(SubscriptionManager, ());
        let client = SubscriptionManagerClient::new(&env, &contract_id);
        let plan_id = BytesN::random(&env);
        let merchant = Address::generate(&env);
        client.create_plan(&plan_id, &merchant, &10, &60, &String::from_str(&env, "XLM"), &BytesN::random(&env));
        client.subscribe(&plan_id, &Address::generate(&env));
        client.set_plan_active(&plan_id, &merchant, &false);
        assert!(!client.get_plan(&plan_id).unwrap().active);
    }
}
