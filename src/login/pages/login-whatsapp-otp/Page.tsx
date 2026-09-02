import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useKcContext } from "@/login/KcContext";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { assert } from "tsafe/assert";
import { Template } from "../../components/Template";

export function Page() {
    const { kcContext } = useKcContext();
    assert(kcContext.pageId === "login-whatsapp-otp.ftl");

    const [isSubmitting, setIsSubmitting] = useState(false);

    return (
        <Template displayMessage headerNode="Código de WhatsApp">
            <form
                action={kcContext.url.loginAction}
                method="post"
                className="space-y-6"
                // Conserva en el POST tanto el OTP como el botón `resend`.
                onSubmit={() => window.setTimeout(() => setIsSubmitting(true), 0)}
            >
                <div className="space-y-2 text-center">
                    <MessageCircle className="mx-auto h-10 w-10" aria-hidden="true" />
                    <p className="text-sm text-muted-foreground">
                        Ingresa el código enviado al número{" "}
                        <strong>{kcContext.maskedPhone ?? "registrado"}</strong>.
                    </p>
                </div>

                <div className="flex justify-center">
                    <InputOTP
                        name="otp"
                        maxLength={6}
                        pattern={REGEXP_ONLY_DIGITS}
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        autoFocus
                        required
                    >
                        <InputOTPGroup>
                            <InputOTPSlot index={0} />
                            <InputOTPSlot index={1} />
                            <InputOTPSlot index={2} />
                            <InputOTPSlot index={3} />
                            <InputOTPSlot index={4} />
                            <InputOTPSlot index={5} />
                        </InputOTPGroup>
                    </InputOTP>
                </div>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    Verificar código
                </Button>

                <Button
                    type="submit"
                    name="resend"
                    value="true"
                    variant="outline"
                    className="w-full"
                    disabled={isSubmitting}
                >
                    Reenviar código
                </Button>
            </form>
        </Template>
    );
}
