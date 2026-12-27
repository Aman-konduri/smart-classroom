import { lazy, Suspense, useState, Component } from "react";
import { useReducedMotion } from "framer-motion";
import { asset } from "../../utils/formatters";
const Crystal = lazy(() => import("./Crystal"));
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
let supported;
function canRender() {
  if (supported === undefined) {
    const context = document.createElement("canvas").getContext("webgl2");
    supported = !!context;
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return supported;
}
export default function IceScene3D() {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const still = (
    <img className="crystal-image" src={asset("ice.webp")} alt="" />
  );
  const renderScene = !reduced && canRender();
  return (
    <div className="ice-stage" aria-hidden="true">
      <div className="ice-aura" />
      <div className="orbit">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="ice-mesh">
        <SceneBoundary fallback={still}>
          {(!ready || !renderScene) && still}
          {renderScene && (
            <Suspense fallback={null}>
              <Crystal onReady={() => setReady(true)} />
            </Suspense>
          )}
        </SceneBoundary>
      </div>
      <div className="shine" />
    </div>
  );
}
