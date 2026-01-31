import {Input} from "@/components/ui/input";
import {Eye, EyeOff} from "lucide-react";
import {useState} from "react";
import {cn} from "@/lib/utils";

type PasswordInputProps =
    React.InputHTMLAttributes<HTMLInputElement>

export default function PasswordInput({className, ...props} : PasswordInputProps) {
    const [showPassword, setShowPassword] =  useState(false);
    const togglePasswordVisibility = () => setShowPassword(!showPassword);
    return (
        <div className={'relative h-full w-full'}>
            <Input id="password"
                   type={showPassword ? "text" : "password"}
                   required
                   className={cn(className)}
                   {...props}
            />
            {!showPassword && <Eye onClick={togglePasswordVisibility} className="w-4 h-4 absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer select-none" />}
            {showPassword && <EyeOff onClick={togglePasswordVisibility} className="w-4 h-4 absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer select-none"/>}
        </div>
    )
}