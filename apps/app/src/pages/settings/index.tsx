import { Button } from "@/components/ui/button";

import { PageHeader, PageShell } from "@/components/shared/page-shell";

import { AccountPanel } from "./components/account-panel";
import { AppearancePanel } from "./components/appearance-panel";
import { AvatarPicker } from "./components/avatar-picker";
import { DeleteAccountDialog } from "./components/delete-account-dialog";
import { PasswordForm } from "./components/password-form";
import { ProfileForm } from "./components/profile-form";
import { SettingsSection } from "./components/settings-section";
import { useSettingsPage } from "./use-settings-page";

const Settings = () => {
  const page = useSettingsPage();

  return (
    <PageShell isLoading={page.isLoading}>
      <PageHeader title="Settings" />

      <div className="set-cols">
        <div className="set-col">
          <AppearancePanel />
          {!page.isDemo && (
            <SettingsSection title="Profile">
              <AvatarPicker />
              <ProfileForm user={page.user} />
            </SettingsSection>
          )}
        </div>
        <div className="set-col">
          {page.isDemo && (
            <section className="pn set-panel">
              <h2>Profile</h2>
              <p className="t-sub set-note">
                This is a temporary sandbox account, so profile, password and account changes are switched off. Create a free account to manage your own.
              </p>
              <Button variant="primary" size="lg" onClick={page.handleCreateAccount}>
                Create free account
              </Button>
            </section>
          )}
          {!page.isDemo && (
            <SettingsSection title="Password" description="Change the password you use to sign in.">
              <PasswordForm />
            </SettingsSection>
          )}
          <AccountPanel isDemo={page.isDemo} isLeaving={page.isLeaving} onSignOut={page.handleSignOut} onDelete={() => page.setDeleting(true)} />
        </div>
      </div>

      {page.isDeleting && <DeleteAccountDialog isDeleting={page.isRemoving} onConfirm={page.handleDelete} onClose={() => page.setDeleting(false)} />}
    </PageShell>
  );
};

export default Settings;
