import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Loader2, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const categories = [
  { value: "pet_friendly", label: "🐾 Pet Friendly" },
  { value: "music", label: "🎶 Music" },
  { value: "food", label: "🍔 Food" },
  { value: "garage_sale", label: "🛍️ Garage Sale" },
  { value: "religious", label: "🙏 Religious" },
  { value: "sports", label: "⚽ Sports" },
  { value: "arts", label: "🎨 Arts" },
  { value: "community", label: "🤝 Community" },
  { value: "other", label: "📌 Other" }
];

export default function PostEvent() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location_name: "",
    address: "",
    category: "",
    organizer_contact: "",
    latitude: 0,
    longitude: 0
  });
  
  const [imageFile, setImageFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const createEventMutation = useMutation({
    mutationFn: async (eventData) => {
      let image_url = "";
      
      if (imageFile) {
        setIsUploading(true);
        const { file_url } = await base44.integrations.Core.UploadFile({ file: imageFile });
        image_url = file_url;
        setIsUploading(false);
      }
      
      return base44.entities.Event.create({
        ...eventData,
        image_url,
        interested_count: 0,
        cool_count: 0,
        never_count: 0,
        reactions: []
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      toast.success("Event posted successfully!");
      navigate(createPageUrl("Discover"));
    },
    onError: (error) => {
      toast.error("Failed to post event. Please try again.");
      console.error("Error posting event:", error);
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.date || !formData.time || !formData.location_name || !formData.category) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    createEventMutation.mutate(formData);
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2 text-gray-800 dark:text-gray-200">
            Post an Event
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Share what's happening in your community
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="clay-card rounded-3xl border-none">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-800 dark:text-gray-200">Event Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Image Upload */}
                <div>
                  <Label className="text-gray-700 dark:text-gray-300">Event Image</Label>
                  <div className="mt-2">
                    <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-purple-300 dark:border-purple-700 rounded-2xl cursor-pointer hover:border-purple-500 transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        {imageFile ? (
                          <>
                            <CheckCircle className="w-10 h-10 mb-2 text-green-500" />
                            <p className="text-sm text-gray-600 dark:text-gray-400">{imageFile.name}</p>
                          </>
                        ) : (
                          <>
                            <Upload className="w-10 h-10 mb-2 text-purple-400" />
                            <p className="text-sm text-gray-600 dark:text-gray-400">Click to upload image</p>
                          </>
                        )}
                      </div>
                      <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                    </label>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <Label htmlFor="title" className="text-gray-700 dark:text-gray-300">Event Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Summer Music Festival"
                    className="mt-2 rounded-2xl"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <Label htmlFor="description" className="text-gray-700 dark:text-gray-300">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Tell people about your event..."
                    className="mt-2 rounded-2xl min-h-[120px]"
                  />
                </div>

                {/* Date and Time */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className="text-gray-700 dark:text-gray-300">Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className="mt-2 rounded-2xl"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className="text-gray-700 dark:text-gray-300">Time *</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className="mt-2 rounded-2xl"
                      required
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <Label htmlFor="location_name" className="text-gray-700 dark:text-gray-300">Location Name *</Label>
                  <Input
                    id="location_name"
                    value={formData.location_name}
                    onChange={(e) => handleInputChange('location_name', e.target.value)}
                    placeholder="Central Park"
                    className="mt-2 rounded-2xl"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="address" className="text-gray-700 dark:text-gray-300">Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="123 Main St, City, State"
                    className="mt-2 rounded-2xl"
                  />
                </div>

                {/* Category */}
                <div>
                  <Label className="text-gray-700 dark:text-gray-300">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => handleInputChange('category', value)}
                  >
                    <SelectTrigger className="mt-2 rounded-2xl">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Organizer Contact */}
                <div>
                  <Label htmlFor="contact" className="text-gray-700 dark:text-gray-300">Contact (Email or Phone)</Label>
                  <Input
                    id="contact"
                    value={formData.organizer_contact}
                    onChange={(e) => handleInputChange('organizer_contact', e.target.value)}
                    placeholder="organizer@email.com or (555) 123-4567"
                    className="mt-2 rounded-2xl"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full clay-button text-white rounded-2xl py-6 text-lg"
                  disabled={createEventMutation.isPending || isUploading}
                >
                  {createEventMutation.isPending || isUploading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      {isUploading ? "Uploading image..." : "Posting event..."}
                    </>
                  ) : (
                    "Post Event"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}