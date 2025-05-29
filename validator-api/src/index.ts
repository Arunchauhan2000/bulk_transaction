import axios from "axios";

const baseURL = "http://localhost:1317";

async function getValidatorInfo(validatorAddr: string) {
  try {
    const response = await axios.get(
      `${baseURL}/cosmos/staking/v1beta1/validators/${validatorAddr}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching validator info:", error);
    throw error;
  }
}

(async () => {
  const validatorAddr = "ethmvaloper1jld0d60df79lnqknuzamuc2wzkch3py6dje6ru";
  const data = await getValidatorInfo(validatorAddr);
  console.log("Validator Info:", data);
})();
