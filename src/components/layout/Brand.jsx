import { asset } from "../../utils/formatters";
export default function Brand() {
  return (
    <div className="brand">
      <img src={asset("polar.svg")} alt="" />
      <span>Polar</span>
    </div>
  );
}
