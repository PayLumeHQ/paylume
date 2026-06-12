#![no_std]
#![allow(deprecated)]

use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Address, Env, String};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct MerchantProfile {
    pub wallet: Address,
    pub metadata_uri: String,
    pub active: bool,
}

#[contracttype]
pub enum DataKey {
    Merchant(Address),
}

#[contract]
pub struct MerchantRegistry;

#[contractimpl]
impl MerchantRegistry {
    pub fn register(env: Env, merchant: Address, wallet: Address, metadata_uri: String) {
        merchant.require_auth();
        let profile = MerchantProfile { wallet: wallet.clone(), metadata_uri, active: true };
        env.storage().persistent().set(&DataKey::Merchant(merchant.clone()), &profile);
        env.events().publish((symbol_short!("reg"), merchant), wallet);
    }

    pub fn update(env: Env, merchant: Address, wallet: Address, metadata_uri: String, active: bool) {
        merchant.require_auth();
        let profile = MerchantProfile { wallet: wallet.clone(), metadata_uri, active };
        env.storage().persistent().set(&DataKey::Merchant(merchant.clone()), &profile);
        env.events().publish((symbol_short!("update"), merchant), wallet);
    }

    pub fn set_active(env: Env, merchant: Address, active: bool) {
        merchant.require_auth();
        let mut profile: MerchantProfile = env.storage().persistent().get(&DataKey::Merchant(merchant.clone())).unwrap();
        profile.active = active;
        env.storage().persistent().set(&DataKey::Merchant(merchant.clone()), &profile);
        env.events().publish((symbol_short!("active"), merchant), active);
    }

    pub fn get(env: Env, merchant: Address) -> Option<MerchantProfile> {
        env.storage().persistent().get(&DataKey::Merchant(merchant))
    }

    pub fn is_active(env: Env, merchant: Address) -> bool {
        let profile: Option<MerchantProfile> = env.storage().persistent().get(&DataKey::Merchant(merchant));
        profile.map(|p| p.active).unwrap_or(false)
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::Address as _;

    #[test]
    fn registers_profile() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register(MerchantRegistry, ());
        let client = MerchantRegistryClient::new(&env, &contract_id);
        let merchant = Address::generate(&env);
        let wallet = Address::generate(&env);
        client.register(&merchant, &wallet, &String::from_str(&env, "ipfs://profile"));
        let profile = client.get(&merchant).unwrap();
        assert_eq!(profile.wallet, wallet);
        assert!(profile.active);
        assert!(client.is_active(&merchant));
        client.set_active(&merchant, &false);
        assert!(!client.is_active(&merchant));
    }
}
