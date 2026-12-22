import * as Icon from "@/components/icons";
import { StatePanel } from "@/components/shared/state-panel";

/** Something the server did not send. */
export const LoadFailed = () => (
  <section className="panel">
    <StatePanel title="Could not load this" description="Check your connection and open the page again." icon={<Icon.TriangleAlert size={20} />} />
  </section>
);
