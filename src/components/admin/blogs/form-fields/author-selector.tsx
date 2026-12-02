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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Control } from "react-hook-form";
import { TAuthor } from "@/types/blog";
import { BlogFormValues } from "@/schemas/blog.schemas";
interface AuthorSelectorProps {
  authors: TAuthor[];
  control: Control<BlogFormValues>;
  name: keyof BlogFormValues;
  label?: string;
}

export function AuthorSelector({
  authors,
  control,
  name,
  label = "Author",
}: AuthorSelectorProps) {
  return (
    <Card className="border-0 shadow-none bg-white rounded-xl p-0">
      <CardHeader className="px-0 pt-0 pb-3">
        <CardTitle className="text-lg font-semibold text-left">{label}</CardTitle>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <FormField
          control={control}
          name={name}
          render={({ field }) => (
            <FormItem className="text-left">
              <FormLabel>Select Author</FormLabel>
              <Select
                onValueChange={(value) => field.onChange(parseInt(value))}
                value={field.value ? field.value.toString() : ""}
              >
                <FormControl>
                  <SelectTrigger className="w-full overflow-hidden">
                    <SelectValue placeholder="Choose an author" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {authors.map((author) => (
                    <SelectItem
                      key={author.id}
                      value={author.id.toString()}
                      className="flex items-center space-x-2"
                    >
                      <div className="flex items-center space-x-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={author.picture} alt={author.name} />
                          <AvatarFallback>
                            {author.name.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{author.name}</div>
                          <div className="text-sm text-gray-500">{author.role}</div>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}