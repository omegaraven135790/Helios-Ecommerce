"use client"

import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "./input"
import { Textarea } from "./textarea"
import { Button } from "./button"
import {useState} from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

function ContactForm() {
const [isOpen, setIsOpen] = useState(false);
const [email, setEmail] = useState('');
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  if(email.trim() === '' || !email.includes('@')) return;
  setIsOpen(true);
  setEmail('');
  e.currentTarget.reset();
}

  return (
    <>

    <form className="w-full max-w-3xl rounded-2xl border border-text-color/15 bg-white/80 p-5 shadow-lg sm:p-8" onSubmit={handleSubmit}>
      <FieldGroup className="gap-5">
        <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2">
          <Field className="min-w-0">
            <FieldLabel htmlFor="emailInput">Email</FieldLabel>
            <Input
              type="email"
              id="emailInput"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="h-11 bg-white px-3 text-text-color placeholder:text-slate-500"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
            />
          </Field>

          <Field className="min-w-0">
            <FieldLabel htmlFor="purpose">Purpose</FieldLabel>
            <Input
              type="text"
              id="purpose"
              name="purpose"
              placeholder="How can we help?"
              className="h-11 bg-white px-3 text-text-color placeholder:text-slate-500"
              required
            />
          </Field>
        </div>

        <Field className="min-w-0">
          <FieldLabel htmlFor="message">Message</FieldLabel>
          <Textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            rows={5}
            className="min-h-32 resize-y bg-white px-3 text-text-color placeholder:text-slate-500"
            required
          />
        </Field>
        <Button type="submit" className="bg-secondary-color hover:bg-secondary-color/80 text-white">Send Message</Button>
      </FieldGroup>
    </form>
    
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px] bg-white/80">
        <DialogHeader>
          <DialogTitle>This is a demo site </DialogTitle>
          <DialogDescription>
            Thank you for your message. this contact form is non-functional and only for demonstration purposes.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={() => setIsOpen(false)} className = "bg-blue-500 hover:bg-blue-600 text-white">Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    </>
    

    
  )
}

export default ContactForm
