import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Control } from "react-hook-form";
import { TCategory } from "@/types/blog";
import { BlogFormValues } from "@/schemas/blog.schemas";

interface CategorySelectorProps {
  categories: TCategory[];
  control: Control<BlogFormValues>;
  name: keyof BlogFormValues;
  label?: string;
}

export function CategorySelector({
  categories,
  control,
  name,
  label = "Category",
}: CategorySelectorProps) {
  return (
    <div className="rounded-xl border border-gray-200/80 bg-white p-4 space-y-3 text-left">
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem className="text-left">
            <FormLabel className="text-sm font-semibold text-gray-900">
              {label}
            </FormLabel>
            <Select
              onValueChange={(value) => field.onChange(value)}
              value={typeof field.value === "string" ? field.value : ""}
            >
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem
                    key={category.category_name}
                    value={category.category_name}
                  >
                    {category.category_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
