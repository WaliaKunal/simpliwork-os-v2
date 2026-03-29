
import { NewDealForm } from "../../../components/new-deal-form";
import { createDeal } from "../../../actions/deals";

export default function NewDealPage() {
  return <NewDealForm createDeal={createDeal} />;
}
