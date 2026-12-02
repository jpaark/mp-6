import { auth } from "@/auth";
import { connection } from "next/server";

export const instant = false;

export default async function Home() {
    await connection();
    // Used AI to find use of await auth().
    // auth() checks for a signed-in user, and await waits for the result.
    // The result is their session, or null if they’re signed out.
    const session = await auth();
    const user = session?.user;

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-indigo-50 p-6">
            <div className="w-full max-w-sm rounded-2xl border border-indigo-100 bg-white p-8 text-center text-slate-900">
                <h1 className="mb-6 text-2xl font-bold text-indigo-950">GitHub Profile Card</h1>

                {user ? (
                    <div>
                        {user.image && (
                            <img
                                src={user.image}
                                alt="GitHub profile picture"
                                className="mx-auto mb-4 h-24 w-24 rounded-full"
                            />
                        )}
                        <p className="text-lg font-semibold">{user.name}</p>
                    </div>
                ) : (
                    <a
                        href="/api/auth/signin"
                        className="block rounded-lg bg-indigo-700 px-4 py-3 font-semibold text-white"
                    >
                        Sign in with GitHub
                    </a>
                )}
            </div>
        </main>
    );
}
