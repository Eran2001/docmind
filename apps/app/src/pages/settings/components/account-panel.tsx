import { Button } from "@/components/ui/button";

interface AccountPanelProps {
  isDemo: boolean;
  isLeaving: boolean;
  onSignOut: () => void;
  onDelete: () => void;
}

/** Leave, and for a real account, close it. */
export const AccountPanel = ({ isDemo, isLeaving, onSignOut, onDelete }: AccountPanelProps) => (
  <section className="pn set-line">
    <h2>Sign out of DocMind</h2>
    <Button variant="secondary" size="lg" loading={isLeaving} onClick={onSignOut}>
      Sign out
    </Button>
    {!isDemo && (
      <div className="set-danger">
        <div>
          <b>Delete account</b>
          <p className="t-sub">Permanently removes your account, your chats and feedback. Shared collections stay with the workspace.</p>
        </div>
        <Button variant="secondary-destructive" onClick={onDelete}>
          Delete account
        </Button>
      </div>
    )}
  </section>
);
