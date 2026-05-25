import { ReactNode } from "react";
import { Button } from "@lib/components/Button";
import { useAppStore } from "@lib/hooks/useAppStore";
import { houses } from "@lib/constants/houses";
import { HouseCard } from "./HouseCard";

interface HousePreferenceGatewayProps {
  children: ReactNode;
}

export const HousePreferenceGateway = ({ children }: HousePreferenceGatewayProps) => {
  const preferredHouse = useAppStore((store) => store.preferredHouse);
  const setPreferredHouse = useAppStore((store) => store.setPreferredHouse);

  // `null` is an explicit user choice ("show all characters"); only `undefined`
  // (no choice yet) should keep the gateway closed. A truthy check treats `null`
  // as "not chosen" and traps the user on this screen forever.
  if (preferredHouse !== undefined) return <>{children}</>;

  return (
    <div className="flex flex-col items-center justify-center gap-8 pt-30">
      <h1 className="text-center text-3xl tracking-widest font-stretch-extra-expanded">
        Choose your preferred house
      </h1>

      <div className="flex flex-wrap items-center justify-evenly gap-12">
        {houses.map((house) => (
          <HouseCard key={house} house={house} onClick={setPreferredHouse} />
        ))}
      </div>

      <Button onClick={() => setPreferredHouse(null)} className="self-center text-lg">
        Show all characters
      </Button>
    </div>
  );
};
