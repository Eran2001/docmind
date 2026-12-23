import { Dialog } from "@cloudflare/kumo";
import { Button } from "@/components/ui/button";

import * as Icon from "@/components/icons";

export const CloseButton = () => (
  <Dialog.Close
    render={(props) => <Button {...props} variant="ghost" shape="square" aria-label="Close" className="absolute top-3 right-3" icon={<Icon.X size={16} />} />}
  />
);

export const OverlayHeading = ({ title, description }: { title: string; description: string }) => (
  <div className="overlay-head relative pr-14">
    <Dialog.Title className="t-section">{title}</Dialog.Title>
    <Dialog.Description className="t-sub">{description}</Dialog.Description>
    <CloseButton />
  </div>
);
