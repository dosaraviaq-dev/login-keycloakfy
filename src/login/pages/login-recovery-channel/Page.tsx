import { Button } from "@/components/ui/button";
import { useKcContext } from "@/login/KcContext";
import { Mail, MessageCircle } from "lucide-react";
import { useState } from "react";
import { assert } from "tsafe/assert";
import { Template } from "../../components/Template";

export function Page() {
    const { kcContext } = useKcContext();
    assert(kcContext.pageId === "login-recovery-channel.ftl");

    const [isSubmitting, setIsSubmitting] = useState(false);

    return (
        <Template displayMessage headerNode="Recuperar contraseña">
            <form
                action={kcContext.url.loginAction}
                method="post"
                className="space-y-4"
                // El submitter debe seguir habilitado mientras el navegador
                // construye el POST; de lo contrario no envía name/value.
                onSubmit={() => window.setTimeout(() => setIsSubmitting(true), 0)}
            >
                <p className="text-sm text-muted-foreground">
                    Selecciona cómo deseas verificar tu identidad.
                </p>

                <Button
                    type="submit"
                    name="channel"
                    value="email"
                    variant="outline"
                    className="w-full justify-start gap-3"
                    disabled={isSubmitting}
                >
                    <Mail className="h-5 w-5" aria-hidden="true" />
                    Continuar por correo electrónico
                </Button>

                <Button
                    type="submit"
                    name="channel"
                    value="whatsapp"
                    className="w-full justify-start gap-3"
                    disabled={isSubmitting}
                >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Continuar por WhatsApp
                </Button>
            </form>
        </Template>
    );
}
