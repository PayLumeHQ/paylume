#![no_std]
#![allow(deprecated)]
#![allow(clippy::too_many_arguments)]

use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Address, BytesN, Env, String, Vec};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum Status {
    Pending,
    PartiallyPaid,
    Paid,
    Expired,
    Refunded,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Intent {
    pub merchant: Address,
    pub asset: String,
    pub amount: i128,
    pub amount_paid: i128,
    pub expiration: u64,
    pub metadata_hash: BytesN<32>,
    pub allow_partial: bool,
    pub status: Status,
    pub payers: Vec<Address>,
}

#[contracttype]
pub enum DataKey {
    Intent(BytesN<32>),
}

#[contract]
pub struct PaymentIntent;

#[contractimpl]
impl PaymentIntent {
    pub fn create(env: Env, id: BytesN<32>, merchant: Address, asset: String, amount: i128, expiration: u64, metadata_hash: BytesN<32>, allow_partial: bool) {
        merchant.require_auth();
        let intent = Intent {
            merchant: merchant.clone(),
            asset,
            amount,
            amount_paid: 0,
            expiration,
            metadata_hash,
            allow_partial,
            status: Status::Pending,
            payers: Vec::new(&env),
        };
        env.storage().persistent().set(&DataKey::Intent(id.clone()), &intent);
        env.events().publish((symbol_short!("created"), merchant), id);
    }

    pub fn record_payment(env: Env, id: BytesN<32>, payer: Address, amount: i128) -> Status {
        payer.require_auth();
        let mut intent: Intent = env.storage().persistent().get(&DataKey::Intent(id.clone())).unwrap();
        if env.ledger().timestamp() > intent.expiration {
            intent.status = Status::Expired;
            env.storage().persistent().set(&DataKey::Intent(id), &intent);
            return Status::Expired;
        }
        if !intent.allow_partial && amount < intent.amount {
            panic!("partial payment disabled");
        }
        intent.amount_paid += amount;
        intent.payers.push_back(payer.clone());
        intent.status = if intent.amount_paid >= intent.amount { Status::Paid } else { Status::PartiallyPaid };
        env.storage().persistent().set(&DataKey::Intent(id.clone()), &intent);
        env.events().publish((symbol_short!("paid"), id), (payer, amount));
        intent.status
    }

    pub fn record_refund(env: Env, id: BytesN<32>, merchant: Address) {
        merchant.require_auth();
        let mut intent: Intent = env.storage().persistent().get(&DataKey::Intent(id.clone())).unwrap();
        if intent.merchant != merchant {
            panic!("merchant mismatch");
        }
        intent.status = Status::Refunded;
        env.storage().persistent().set(&DataKey::Intent(id.clone()), &intent);
        env.events().publish((symbol_short!("refund"), merchant), id);
    }

    pub fn mark_expired(env: Env, id: BytesN<32>) -> Status {
        let mut intent: Intent = env.storage().persistent().get(&DataKey::Intent(id.clone())).unwrap();
        if env.ledger().timestamp() <= intent.expiration {
            return intent.status;
        }
        if intent.status == Status::Pending || intent.status == Status::PartiallyPaid {
            intent.status = Status::Expired;
            env.storage().persistent().set(&DataKey::Intent(id.clone()), &intent);
            env.events().publish((symbol_short!("expire"), intent.merchant), id);
        }
        intent.status
    }

    pub fn get(env: Env, id: BytesN<32>) -> Option<Intent> {
        env.storage().persistent().get(&DataKey::Intent(id))
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::{Address as _, BytesN as _, Ledger};

    #[test]
    fn tracks_partial_payment() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register(PaymentIntent, ());
        let client = PaymentIntentClient::new(&env, &contract_id);
        let id = BytesN::random(&env);
        let merchant = Address::generate(&env);
        let payer = Address::generate(&env);
        client.create(&id, &merchant, &String::from_str(&env, "XLM"), &100, &999_999, &BytesN::random(&env), &true);
        assert_eq!(client.record_payment(&id, &payer, &40), Status::PartiallyPaid);
    }

    #[test]
    fn marks_expired_intent() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register(PaymentIntent, ());
        let client = PaymentIntentClient::new(&env, &contract_id);
        let id = BytesN::random(&env);
        let merchant = Address::generate(&env);
        client.create(&id, &merchant, &String::from_str(&env, "XLM"), &100, &10, &BytesN::random(&env), &true);
        env.ledger().set_timestamp(11);
        assert_eq!(client.mark_expired(&id), Status::Expired);
        assert_eq!(client.get(&id).unwrap().status, Status::Expired);
    }
}
