'use client';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export default function AdminPage() {
  const [description, setDescription] = useState("");

  const generateDescription = async () => {
    const response = await fetch("/api/generate-description");
    const data = await response.json();
    setDescription(data.description);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Products</CardTitle>
          <CardDescription>Manage your products here.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button>Add New Product</Button>
        </CardContent>
      </Card>
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>AI Features</CardTitle>
          <CardDescription>
            Generate product descriptions using AI.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid w-full gap-2">
            <Button onClick={generateDescription}>
              Generate Product Description
            </Button>
            <Label htmlFor="description">Generated Description</Label>
            <Textarea
              id="description"
              value={description}
              readOnly
              rows={10}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
