#![no_std]
#![allow(deprecated)]

use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Address, BytesN, Env, String, Vec};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Refund {
    pub merchant: Address,
    pub payment_id: BytesN<32>,
    pub amount: i128,
    pub asset: String,
    pub metadata_hash: BytesN<32>,
}

#[contracttype]
pub enum DataKey {
    Refund(BytesN<32>),
    RefundsByPayment(BytesN<32>),
}

#[contract]
pub struct RefundRegistry;

#[contractimpl]
impl RefundRegistry {
    pub fn record(env: Env, refund_id: BytesN<32>, merchant: Address, payment_id: BytesN<32>, amount: i128, asset: String, metadata_hash: BytesN<32>) {
        merchant.require_auth();
        let refund = Refund { merchant: merchant.clone(), payment_id, amount, asset, metadata_hash };
        env.storage().persistent().set(&DataKey::Refund(refund_id.clone()), &refund);
        let mut refund_ids: Vec<BytesN<32>> = env
            .storage()
            .persistent()
            .get(&DataKey::RefundsByPayment(refund.payment_id.clone()))
            .unwrap_or(Vec::new(&env));
        refund_ids.push_back(refund_id.clone());
        env.storage().persistent().set(&DataKey::RefundsByPayment(refund.payment_id.clone()), &refund_ids);
        env.events().publish((symbol_short!("refund"), merchant), refund_id);
    }

    pub fn get(env: Env, refund_id: BytesN<32>) -> Option<Refund> {
        env.storage().persistent().get(&DataKey::Refund(refund_id))
    }

    pub fn total_refunded_for_payment(env: Env, payment_id: BytesN<32>) -> i128 {
        let refund_ids: Vec<BytesN<32>> = env
            .storage()
            .persistent()
            .get(&DataKey::RefundsByPayment(payment_id))
            .unwrap_or(Vec::new(&env));
        let mut total = 0;
        for refund_id in refund_ids.iter() {
            let refund: Refund = env.storage().persistent().get(&DataKey::Refund(refund_id)).unwrap();
            total += refund.amount;
        }
        total
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::{Address as _, BytesN as _};

    #[test]
    fn records_refund() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register(RefundRegistry, ());
        let client = RefundRegistryClient::new(&env, &contract_id);
        let refund_id = BytesN::random(&env);
        let payment_id = BytesN::random(&env);
        client.record(&refund_id, &Address::generate(&env), &payment_id, &5, &String::from_str(&env, "XLM"), &BytesN::random(&env));
        assert_eq!(client.get(&refund_id).unwrap().amount, 5);
        assert_eq!(client.total_refunded_for_payment(&payment_id), 5);
    }
}
