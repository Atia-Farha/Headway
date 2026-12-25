import { cn } from 'cn';

import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';

export default function SignupForm({ className, ...props }) {
    return (
        <form className={cn('flex flex-col gap-6', className)} {...props}>
            <FieldGroup>
                <div className="flex flex-col items-center gap-1 text-center">
                    <h1 className="text-2xl font-bold">Create your account</h1>
                    <p className="text-sm text-balance text-muted-foreground">Fill in the form below to create your account</p>
                </div>
                <Field>
                    <FieldLabel htmlFor="name">Full Name</FieldLabel>
                    <Input id="name" type="text" placeholder="John Doe" required className="bg-background" />
                </Field>
                <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input id="email" type="email" placeholder="name@example.com" required className="bg-background" />
                </Field>
                <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input id="password" type="password" required className="bg-background" />
                    <FieldDescription>Must be at least 8 characters long.</FieldDescription>
                </Field>
                <Field>
                    <FieldLabel htmlFor="confirm-password">Confirm Password</FieldLabel>
                    <Input id="confirm-password" type="password" required className="bg-background" />
                    <FieldDescription>Please confirm your password.</FieldDescription>
                </Field>
                <Field>
                    <Button type="submit">Create Account</Button>
                </Field>
                <Separator />
                <Field>
                    <FieldDescription className="px-6 text-center">
                        Already have an account? <a href="/login">Sign in</a>
                    </FieldDescription>
                </Field>
            </FieldGroup>
        </form>
    );
}
