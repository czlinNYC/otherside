import { SignInButton, SignOutButton, SignUpButton,  SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import styles from "./css.module.scss";
import flatCss from "../app/(utils)/flatCss"
const css = (items: string): string => flatCss(styles, items)
export const Navigation = () => {
    return (
        <>
            <div className={`cp ft24 flx-r btwn p6 ${css('main')}`}>
                <span>Otherside news app</span>
                <div className={`flx-r`}>
                    <SignedOut>
                        <SignInButton mode="modal">
                            <div className={css('button')}>Sign In</div>
                        </SignInButton>    
                        <SignUpButton>
                            <div className={css('button')}>Sign Up</div>
                        </SignUpButton>
                    </SignedOut>
                    <SignedIn>
                        <SignOutButton>
                            <div className={css('button')}>Sign Out</div>
                        </SignOutButton>
                        <UserButton/>
                    </SignedIn>
                </div>
            </div>
            <hr className={`bca m0`}></hr>
        </>
    );
};
