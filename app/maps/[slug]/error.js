"use client";

import { useRouter } from 'next/navigation'
import Button from "@/components/ui/Button";

export default function Error() {

    const router = useRouter()

    const redirectToHome = () => {
        router.push("/");
    }


    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-4xl font-bold mb-4">Erreur 404</h1>
            <p className="text-lg">La page que vous recherchez n&#39;existe pas.</p>

            <Button onClick={redirectToHome} className="mt-4">
                Retour à l&#39;accueil
            </Button>
        </div>
    );
}