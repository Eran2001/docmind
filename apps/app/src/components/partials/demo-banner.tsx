import { Button } from "@cloudflare/kumo";

import { useLeaveDemo } from "@/hooks/use-leave-demo";
import { useDemo } from "@/queries/auth-queries";

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

/** For demo visitors only: what is left in the sandbox, and the way out. */
export const DemoBanner = () => {
  const demo = useDemo();
  const leave = useLeaveDemo();
  if (!demo) return null;

  return (
    <div role="status" className="row hidden gap-3 pr-2 sm:flex">
      <span className="badge badge-dot tone-mark">Demo</span>
      <span className="t-note hidden lg:inline">
        {plural(demo.questionsLeft, "question", "questions")} and {plural(demo.uploadsLeft, "upload", "uploads")} left
      </span>
      <Button size="sm" variant="primary" onClick={() => leave("register")}>
        Create free account
      </Button>
    </div>
  );
};
