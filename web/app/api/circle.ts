import * as pkgWallets from "@circle-fin/developer-controlled-wallets";
import * as pkgContracts from "@circle-fin/smart-contract-platform";

export const { initiateDeveloperControlledWalletsClient } = pkgWallets as any;
export const { initiateSmartContractPlatformClient } = pkgContracts as any;

export function walletsClient() {
  return initiateDeveloperControlledWalletsClient({
    apiKey: process.env.CIRCLE_API_KEY!,
    entitySecret: process.env.CIRCLE_ENTITY_SECRET!,
  });
}

export function contractsClient() {
  return initiateSmartContractPlatformClient({
    apiKey: process.env.CIRCLE_API_KEY!,
    entitySecret: process.env.CIRCLE_ENTITY_SECRET!,
  });
}
