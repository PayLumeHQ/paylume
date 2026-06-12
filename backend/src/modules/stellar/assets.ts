import { Asset, Networks } from "@stellar/stellar-sdk";
import { env } from "../../config/env.js";

export type SupportedAsset = {
  code: string;
  issuer?: string;
  type: "native" | "credit_alphanum4" | "credit_alphanum12";
};

export const networkPassphrase =
  env.STELLAR_NETWORK === "mainnet"
    ? Networks.PUBLIC
    : env.STELLAR_NETWORK_PASSPHRASE;

export function supportedAssets(): SupportedAsset[] {
  const assets: SupportedAsset[] = [{ code: "XLM", type: "native" }];
  if (env.USDC_ASSET_ISSUER)
    assets.push({
      code: env.USDC_ASSET_CODE,
      issuer: env.USDC_ASSET_ISSUER,
      type: "credit_alphanum4",
    });
  return assets;
}

export function toStellarAsset(asset: SupportedAsset): Asset {
  if (asset.type === "native") return Asset.native();
  if (!asset.issuer) throw new Error(`Issuer is required for ${asset.code}`);
  return new Asset(asset.code, asset.issuer);
}
