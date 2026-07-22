"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { anuncie } from "@/data/content";
import { buildWhatsappAnuncianteUrl } from "@/data/links";

type Campos = {
  nome: string;
  empresa: string;
  telefone: string;
  email: string;
  mensagem: string;
};

type Erros = Partial<Record<keyof Campos, string>>;

const valoresIniciais: Campos = {
  nome: "",
  empresa: "",
  telefone: "",
  email: "",
  mensagem: "",
};

/** Validação básica no cliente — sem backend nesta fase. */
function validar(campos: Campos): Erros {
  const erros: Erros = {};

  if (campos.nome.trim().length < 2) {
    erros.nome = "Informe seu nome.";
  }
  if (campos.empresa.trim().length < 2) {
    erros.empresa = "Informe o nome da empresa.";
  }
  // 10 ou 11 dígitos (fixo ou celular com DDD)
  const digitos = campos.telefone.replace(/\D/g, "");
  if (digitos.length < 10 || digitos.length > 11) {
    erros.telefone = "Informe um telefone válido com DDD.";
  }
  if (campos.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(campos.email.trim())) {
    erros.email = "E-mail inválido.";
  }
  if (campos.mensagem.trim().length < 10) {
    erros.mensagem = "Conte um pouco mais (mínimo 10 caracteres).";
  }

  return erros;
}

/** Monta a mensagem que chega pronta no WhatsApp comercial. */
function montarMensagem(c: Campos): string {
  return [
    "Olá! Tenho interesse em anunciar no Guarapari Acontece.",
    "",
    `*Nome:* ${c.nome.trim()}`,
    `*Empresa:* ${c.empresa.trim()}`,
    `*Telefone:* ${c.telefone.trim()}`,
    c.email.trim() ? `*E-mail:* ${c.email.trim()}` : null,
    "",
    `*Mensagem:* ${c.mensagem.trim()}`,
  ]
    .filter((linha) => linha !== null)
    .join("\n");
}

export default function AnuncieForm() {
  const [campos, setCampos] = useState<Campos>(valoresIniciais);
  const [erros, setErros] = useState<Erros>({});
  const [enviado, setEnviado] = useState(false);

  const atualizar = (campo: keyof Campos, valor: string) => {
    setCampos((atual) => ({ ...atual, [campo]: valor }));
    // limpa o erro do campo assim que o usuário corrige
    setErros((atual) => ({ ...atual, [campo]: undefined }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const novosErros = validar(campos);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    window.open(
      buildWhatsappAnuncianteUrl(montarMensagem(campos)),
      "_blank",
      "noopener,noreferrer",
    );
    setEnviado(true);
  };

  return (
    <Card variant="glass" className="p-6 sm:p-8">
      <h3 className="text-2xl font-bold uppercase text-white">
        {anuncie.form.titulo}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-silver-400">
        {anuncie.form.descricao}
      </p>

      <form onSubmit={onSubmit} noValidate className="mt-6 flex flex-col gap-4">
        <Campo
          id="nome"
          label="Nome"
          value={campos.nome}
          erro={erros.nome}
          autoComplete="name"
          onChange={(v) => atualizar("nome", v)}
        />
        <Campo
          id="empresa"
          label="Empresa"
          value={campos.empresa}
          erro={erros.empresa}
          autoComplete="organization"
          onChange={(v) => atualizar("empresa", v)}
        />
        <Campo
          id="telefone"
          label="WhatsApp / Telefone"
          type="tel"
          placeholder="(27) 99999-9999"
          value={campos.telefone}
          erro={erros.telefone}
          autoComplete="tel"
          onChange={(v) => atualizar("telefone", v)}
        />
        <Campo
          id="email"
          label="E-mail"
          type="email"
          opcional
          value={campos.email}
          erro={erros.email}
          autoComplete="email"
          onChange={(v) => atualizar("email", v)}
        />
        <Campo
          id="mensagem"
          label="Mensagem"
          multiline
          placeholder="Conte o que você quer divulgar."
          value={campos.mensagem}
          erro={erros.mensagem}
          onChange={(v) => atualizar("mensagem", v)}
        />

        <Button type="submit" variant="whatsapp" size="lg" className="mt-2 w-full">
          <Send className="size-5" aria-hidden="true" />
          {anuncie.form.cta}
        </Button>

        <p className="text-center text-xs text-silver-400">{anuncie.form.nota}</p>

        {/* Confirmação acessível — anunciada por leitores de tela */}
        <p
          role="status"
          aria-live="polite"
          className={cn(
            "text-center text-sm text-whats-500",
            !enviado && "sr-only",
          )}
        >
          {enviado
            ? "Tudo certo! Abrimos o WhatsApp com sua mensagem pronta para envio."
            : ""}
        </p>
      </form>
    </Card>
  );
}

/* -------------------------------------------------------------------------- */

type CampoProps = {
  id: keyof Campos;
  label: string;
  value: string;
  onChange: (valor: string) => void;
  erro?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  opcional?: boolean;
  multiline?: boolean;
};

/** Campo de formulário com rótulo, estado de erro e ligação aria. */
function Campo({
  id,
  label,
  value,
  onChange,
  erro,
  type = "text",
  placeholder,
  autoComplete,
  opcional = false,
  multiline = false,
}: CampoProps) {
  const base = cn(
    "w-full rounded-xl border bg-navy-950/60 px-4 py-3 text-[0.95rem] text-white",
    "placeholder:text-silver-400/50 transition-colors",
    "focus:border-brand-500 focus:bg-navy-950/90 focus:outline-none",
    erro ? "border-red-400/70" : "border-white/12 hover:border-white/25",
  );

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-silver-200"
      >
        {label}
        {opcional && (
          <span className="ml-1 font-normal text-silver-400">(opcional)</span>
        )}
      </label>

      {multiline ? (
        <textarea
          id={id}
          name={id}
          rows={4}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? `${id}-erro` : undefined}
          className={cn(base, "resize-y")}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? `${id}-erro` : undefined}
          className={base}
        />
      )}

      {erro && (
        <p id={`${id}-erro`} className="mt-1.5 text-xs text-red-400">
          {erro}
        </p>
      )}
    </div>
  );
}
