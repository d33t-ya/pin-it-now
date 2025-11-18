import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import { toast } from "sonner";

export default function ZipcodePrompt({ onZipcodeSet }) {
  const [open, setOpen] = useState(false);
  const [zipcode, setZipcode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    checkZipcode();
  }, []);

  const checkZipcode = async () => {
    const stored = localStorage.getItem("user_zipcode");
    if (stored) {
      onZipcodeSet(stored);
      return;
    }

    try {
      const user = await base44.auth.me();
      if (user.zipcode) {
        localStorage.setItem("user_zipcode", user.zipcode);
        onZipcodeSet(user.zipcode);
      } else {
        setOpen(true);
      }
    } catch (error) {
      // Not logged in, show prompt
      setOpen(true);
    }
  };

  const handleSave = async () => {
    if (!/^\d{5}$/.test(zipcode)) {
      toast.error("Please enter a valid 5-digit zipcode");
      return;
    }

    setIsLoading(true);
    localStorage.setItem("user_zipcode", zipcode);

    try {
      const user = await base44.auth.me();
      await base44.auth.updateMe({ zipcode });
    } catch (error) {
      // User not logged in, just use local storage
    }

    setIsLoading(false);
    onZipcodeSet(zipcode);
    setOpen(false);
    toast.success("Location set!");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="clay-card rounded-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-purple-500" />
            What's your zipcode?
          </DialogTitle>
          <DialogDescription>
            We'll use this to show you events near you and calculate distances.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <Input
            placeholder="Enter 5-digit zipcode"
            value={zipcode}
            onChange={(e) => setZipcode(e.target.value)}
            maxLength={5}
            className="rounded-2xl text-center text-lg"
          />
          <Button
            onClick={handleSave}
            disabled={isLoading}
            className="w-full clay-button text-white rounded-2xl"
          >
            {isLoading ? "Saving..." : "Save Location"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}