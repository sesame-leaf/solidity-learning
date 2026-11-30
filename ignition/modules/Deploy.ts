import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("MyTokenDeploy", (m) => {
    const myTokenC = m.contract("MyToken", ["MyTOken", "MT", 18, 100]);
    const tinyBankC = m.contract("TinyBank", [myTokenC]);
    return { myTokenC, tinyBankC };
});