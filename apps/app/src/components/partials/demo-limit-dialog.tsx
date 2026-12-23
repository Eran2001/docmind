import { Dialog } from "@cloudflare/kumo";
import { Button } from "@/components/ui/button";

import { useLeaveDemo } from "@/hooks/use-leave-demo";
import { useDemoStore } from "@/stores/demo-store";

/** Opens when a demo visitor hits a limit (see lib/api/demo-limit.ts). */
export const DemoLimitDialog = () => {
  const message = useDemoStore((state) => state.limitMessage);
  const close = useDemoStore((state) => state.closeLimit);
  const leave = useLeaveDemo();

  return (
    <Dialog.Root open={message !== null} onOpenChange={(open) => !open && close()}>
      <Dialog className="overflow-hidden p-0">
        <div className="panel-pad grid gap-1">
          <Dialog.Title className="t-section">You've reached the demo limit</Dialog.Title>
          <Dialog.Description className="t-sub">{message}</Dialog.Description>
        </div>
        <div className="overlay-foot">
          <Button variant="secondary" onClick={() => leave("login")}>
            Sign in
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              close();
              leave("register");
            }}
          >
            Create free account
          </Button>
        </div>
      </Dialog>
    </Dialog.Root>
  );
};
