"use client";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";

const formSchema = z.object({
  Lastname: z.string().min(2).max(10),
  Username: z.string().min(3).max(10),
  Firstname: z.string().min(5).max(20),
});

type formSchemaType = z.infer<typeof formSchema>;

export default function Home() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      Lastname: "",
      Username: "",
      Firstname: "",
    },
  });

  const router = useRouter();

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    console.log({ values });
    router.push("/Secondpage");
  };

  <form
    onSubmit={(e) => {
      e.preventDefault();
      form.handleSubmit(handleSubmit)();
    }}
  ></form>;

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="max-w-md w-full flex flex-col gap-4 shadow-lg rounded-xl h-[655px] w-[490px]"
        >
          <img
            src="pineconelogo.png"
            alt="logo"
            className="h-[60px] w-[60px] object-cover rounded-xl"
          />
          <h1 className="text-3xl font-bold">Join us!😎</h1>
          <p>Please provide all current information accurately</p>
          <FormField
            control={form.control}
            name="Firstname"
            render={({ field }) => {
              return (
                <FormItem>
                  <FormLabel>First name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Place holder"
                      type="First name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              );
            }}
          />
          <FormField
            control={form.control}
            name="Lastname"
            render={({ field }) => {
              return (
                <FormItem>
                  <FormLabel>Last name</FormLabel>
                  <FormControl>
                    <Input placeholder="Placeholder" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              );
            }}
          />

          <FormField
            control={form.control}
            name="Username"
            render={({ field }) => {
              return (
                <FormItem>
                  <FormLabel>User name</FormLabel>
                  <FormControl>
                    <Input placeholder="Placeholder" type="" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              );
            }}
          />
          <Button type="submit" className="w-full mt-20">
            Continue 1/3
            <ChevronRight />
          </Button>
        </form>
      </Form>
    </main>
  );
}
