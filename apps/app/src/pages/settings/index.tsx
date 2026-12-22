import { Button } from "@cloudflare/kumo";

import { PageHeader, PageShell } from "@/components/shared/page-shell";

import { AvatarPicker } from "./components/avatar-picker";
import { DeleteAccountDialog } from "./components/delete-account-dialog";
import { PasswordForm } from "./components/password-form";
import { ProfileForm } from "./components/profile-form";
import { SettingsSection } from "./components/settings-section";
import { useSettingsPage } from "./use-settings-page";

const Settings = () => {
  const page = useSettingsPage();

  return (
    <PageShell crumbs={[{ label: "Settings" }]} isLoading={page.isLoading}>
      <PageHeader title="Settings" description="Manage your profile and account security.">
        {!page.isDemo && <AvatarPicker />}
      </PageHeader>

      {page.isDemo ? (
        <section className="panel panel-pad grid gap-3">
          <h2 className="t-section">Settings aren't available in the demo</h2>
          <p className="t-note">
            This is a temporary sandbox account, so profile, password and account changes are switched off. Create a free account to manage your own.
          </p>
          <div className="row">
            <Button variant="primary" onClick={page.handleCreateAccount}>
              Create free account
            </Button>
          </div>
        </section>
      ) : (
        <div className="form-grid form-grid-two">
          <SettingsSection title="Profile" description="Shown to teammates in shared collections.">
            <ProfileForm user={page.user} />
          </SettingsSection>
          <SettingsSection title="Password" description="Change the password you use to sign in.">
            <PasswordForm />
          </SettingsSection>
          <SettingsSection title="Danger zone" description="Irreversible actions.">
            <div className="row justify-between">
              <div className="grid gap-0.5">
                <span className="fw-medium">Delete account</span>
                <span className="t-note">Permanently removes your account, your chats and feedback. Shared collections stay with the workspace.</span>
              </div>
              <Button variant="secondary-destructive" onClick={() => page.setDeleting(true)}>
                Delete account
              </Button>
            </div>
          </SettingsSection>
        </div>
      )}

      {page.isDeleting && <DeleteAccountDialog isDeleting={page.isRemoving} onConfirm={page.handleDelete} onClose={() => page.setDeleting(false)} />}
    </PageShell>
  );
};

export default Settings;
