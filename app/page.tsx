"use client"

import Image from "next/image";
import Farm from "./../public/images/fazenda.jpg"

export default function Login() {
  return (
    <main className="bg-background w-full h-full text-primary">
      <div className="flex flex-col gap-12 min-h-screen items-center justify-center bg-background font-sans dark:bg-black">
          <main className="flex flex-col h-full justify-between items-center gap-4 p-5 py-7 lg:p-2 lg:py-2 bg-background dark:bg-black">
              <div className="flex flex-col justify-between p-4 px-6 py-6 rounded-md shadow-sm w-full bg-background-secondary items-center gap-2">
                  <div className="flex flex-row gap-2 items-center">
                      <Image src={Farm} alt="fazenda" width={70} height={70} className="px-3 py-2" style={{ height: 62, borderRadius: "50%", objectFit: "cover", }} />
                      <h1 className="uppercase text-[36px]">Fazenda</h1>
                  </div>
                  <h1 className="uppercase my-4 text-[20px]">Login</h1>
                  {/* <form id="form-rhf-demo" className="py-8" onSubmit={form.handleSubmit(onSubmit)}>
                      <FieldGroup>
                          <Controller
                              name="tipo"
                              control={form.control}
                              render={({ field, fieldState }) => (
                                  <Field data-invalid={fieldState.invalid}>
                                      <FieldLabel htmlFor="form-rhf-demo-tipo">
                                          Tipo
                                      </FieldLabel>
                                      <Input
                                          {...field}
                                          id="form-rhf-demo-tipo"
                                          value={field.value ?? ""}
                                          aria-invalid={fieldState.invalid}
                                          placeholder="Digite o tipo..."
                                          autoComplete="off"
                                      />
                                      {fieldState.invalid && (
                                          <FieldError errors={[fieldState.error]} />
                                      )}
                                  </Field>
                              )}
                          />
                          <Controller
                              name="grupo"
                              control={form.control}
                              render={({ field, fieldState }) => (
                                  <Field data-invalid={fieldState.invalid}>
                                      <FieldLabel htmlFor="form-rhf-demo-grupo">
                                          Grupo
                                      </FieldLabel>
                                      <Input
                                          {...field}
                                          id="form-rhf-demo-grupo"
                                          value={field.value ?? ""}
                                          aria-invalid={fieldState.invalid}
                                          placeholder="Digite o grupo..."
                                          autoComplete="off"
                                      />
                                      {fieldState.invalid && (
                                          <FieldError errors={[fieldState.error]} />
                                      )}
                                  </Field>
                              )}
                          />
                          <Controller
                              name="descricao"
                              control={form.control}
                              render={({ field, fieldState }) => (
                                  <Field data-invalid={fieldState.invalid}>
                                      <FieldLabel htmlFor="form-rhf-demo-descricao">
                                          Descrição
                                      </FieldLabel>
                                      <Input
                                          {...field}
                                          id="form-rhf-demo-descricao"
                                          value={field.value ?? ""}
                                          aria-invalid={fieldState.invalid}
                                          placeholder="Digite o descrição..."
                                          autoComplete="off"
                                      />
                                      {fieldState.invalid && (
                                          <FieldError errors={[fieldState.error]} />
                                      )}
                                  </Field>
                              )}
                          />
                      </FieldGroup>
                  </form> */}
                  <div className="flex flex-row w-full justify-center">
                      <span className="text-acent text-center text-[14px]">© concrem | 2026</span>
                  </div>
              </div>
          </main>
      </div>
    </main>
  );
}
