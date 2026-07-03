"use client";

import { SignoutButton } from "@/components/auth/signout-button";
import { Avatar, Button, Modal } from "@heroui/react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { LogOut } from "lucide-react";

import { ThemeButton } from "@/components/theme/theme-switch";

export const HomePageContents = () => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery(trpc.user.getProfile.queryOptions());
  const userProfile = data?.user;

  const { data: profileData, isLoading: isProfileLoading } = useQuery(trpc.profile.get.queryOptions());
  const profile = profileData;

  const createProfile = useMutation(
    trpc.profile.create.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(
          trpc.profile.get.queryFilter()
        );
      },
    })
  );

  const initials = userProfile?.name?.slice(0, 2).toUpperCase() || "U";

  return (
    <div className="flex flex-row min-h-screen w-full gap-4 p-2">

      <div className="w-[20%] p-2">

        <div className="text-lg font-bold">Menu</div>

        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <>

            <div className="flex items-center gap-3 bg-zinc-500/10 p-3 rounded-[15px]">
              <div className="">
                <Avatar size="md" className="ring-2 ring-accent/80">
                  <Avatar.Image src={userProfile?.image || ""} />
                  <Avatar.Fallback>{initials}</Avatar.Fallback>
                </Avatar>
              </div>
              <div className="">
                <h2 className="text-md font-bold text-foreground">{userProfile?.name}</h2>
                <p className="text-muted-foreground text-sm text-muted">{userProfile?.email}</p>
              </div>

              <div className="">
                <Modal>
                  <Button size="lg" variant="ghost">
                    <LogOut />
                  </Button>
                  <Modal.Backdrop>
                    <Modal.Container>
                      <Modal.Dialog>
                        <Modal.Header className="items-center text-center">
                          <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                            <LogOut className="size-5" />
                          </Modal.Icon>
                          <Modal.Heading>Logout</Modal.Heading>
                        </Modal.Header>
                        <Modal.Footer className="flex gap-2">
                          <Button className="w-full" slot="close" variant="secondary">Close</Button>
                          <SignoutButton className="w-full" variant="primary" slot="close" />
                        </Modal.Footer>
                      </Modal.Dialog>
                    </Modal.Container>
                  </Modal.Backdrop>
                </Modal>
              </div>

            </div>
          </>
        )}

        <ThemeButton />

      </div>

      <div className="flex-1 p-4">
        <div className="text-lg font-bold">Main Content</div>
        <p>This is the main content area where your application logic will go.</p>
        <p>Feel free to add your components, forms, or any other content here.</p>
        {isProfileLoading ? (
          <p>Loading profile...</p>
        ) : (
          <pre>{JSON.stringify(profile, null, 2)}</pre>
        )}

        <Button
          onClick={() =>
            createProfile.mutate({
              name: "Dev Sagar",
              profileImage: "",
              bannerImage: "",
              bio: "Hello 👋",
            })
          }
        >
          {createProfile.isPending ? "Creating..." : "Create Profile"}
        </Button>

      </div>

    </div>
  );
};  