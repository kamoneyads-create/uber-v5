import React, { useState } from 'react';

interface PasswordLoginProps {
  userName: string;
  onBack: () => void;
  onNext: (password: string) => void;
}

const PasswordLogin: React.FC<PasswordLoginProps> = ({ userName, onBack, onNext }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="h-full bg-white flex flex-col px-6 pt-12 pb-8 text-black font-sans relative overflow-hidden">
      {/* Title */}
      <h1 className="text-[24px] font-bold leading-tight mb-10">
        Que bom que você voltou,<br />
        {userName}.
      </h1>

      {/* Password Input */}
      <div className="relative mb-8">
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Insira sua senha"
          className="w-full border-2 border-black rounded-xl py-4 px-5 text-lg focus:outline-none pr-14"
        />
        <button 
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-5 top-1/2 -translate-y-1/2 text-black"
        >
          <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-xl`}></i>
        </button>
      </div>

      {/* Options */}
      <div className="flex flex-col items-start gap-3">
        <button className="bg-[#F3F3F3] px-5 py-2 rounded-full font-semibold text-[15px] active:scale-95 transition-transform">
          Esqueci minha senha
        </button>
        <button className="bg-[#F3F3F3] px-5 py-2 rounded-full font-semibold text-[15px] active:scale-95 transition-transform">
          Mais opções
        </button>
      </div>

      {/* Bottom Navigation */}
      <div className="mt-auto flex justify-between items-center pt-6">
        <button 
          onClick={onBack}
          className="w-12 h-12 bg-[#F3F3F3] rounded-full flex items-center justify-center active:scale-90 transition-transform"
        >
          <i className="fa-solid fa-arrow-left text-lg"></i>
        </button>

        <button 
          onClick={() => password.trim() && onNext(password)}
          disabled={!password.trim()}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-base transition-all ${
            password.trim() 
              ? 'bg-black text-white active:scale-95' 
              : 'bg-[#F3F3F3] text-[#A6A6A6] cursor-not-allowed'
          }`}
        >
          Avançar
          <i className="fa-solid fa-arrow-right ml-1"></i>
        </button>
      </div>
    </div>
  );
};

export default PasswordLogin;
