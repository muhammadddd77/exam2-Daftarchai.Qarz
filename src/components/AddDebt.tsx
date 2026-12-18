import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { axiosRequest } from "../lib/api"
import { getContacts } from "../lib/requests"
import { debtSchema } from "../schemas/debt"
import Icon from "./Icon"

const AddDebt = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [serverError, setServerError] = useState("")
  const { data: contacts } = useQuery({ queryKey: ["contacts"], queryFn: getContacts })
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(debtSchema),
    defaultValues: { name: "", direction: "they_owe_me", amount: "", currency: "TJS", description: "", due_date: "" },
  })

  async function AddFn(obj: any) {
    setServerError("")
    try {
      let contact = contacts?.find((item: any) => item.name.toLowerCase() === obj.name.toLowerCase())
      if (!contact) {
        const { data } = await axiosRequest.post("/contacts", { name: obj.name })
        contact = data
      }

      await axiosRequest.post("/debts", {
        contact_id: contact.id,
        direction: obj.direction,
        amount: obj.amount,
        currency: obj.currency,
        description: obj.description || undefined,
        due_date: obj.due_date || undefined,
      })
      reset()
      document.getElementById("add-debt")?.hidePopover()
      navigate("/debts")
    } catch (error) {
      console.log(error)
      setServerError("Не удалось сохранить")
    }
    queryClient.invalidateQueries()
  }

  return (
    <>
      <button popoverTarget="add-debt" aria-label={t("Добавить долг")} className="button flex gap-2 p-2 sm:px-4">
        <Icon name="plus" />
        <span className="hidden lg:block">{t("Добавить долг")}</span>
      </button>

      <div popover="auto" id="add-debt" role="dialog" aria-label={t("Новый долг")} className="m-auto w-full max-w-lg rounded-2xl p-6 text-slate-900 backdrop:bg-slate-900/50">
        <h2 className="text-2xl font-semibold">{t("Новый долг")}</h2>
        <form onSubmit={handleSubmit(AddFn)} noValidate className="mt-5 grid gap-4">
          <label>
            {t("Имя человека")}
            <input {...register("name")} list="contacts" className="input" />
          </label>
          <datalist id="contacts">
            {contacts?.map((item: any) => <option key={item.id} value={item.name} />)}
          </datalist>
          {errors.name && <p className="text-sm text-red-600">{t(errors.name.message!)}</p>}

          <label>
            {t("Кто должен")}
            <select {...register("direction")} className="input">
              <option value="they_owe_me">{t("Мне должны")}</option>
              <option value="i_owe_them">{t("Я должен")}</option>
            </select>
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label>
              {t("Сумма")}
              <input {...register("amount")} type="number" step="0.01" className="input" />
            </label>
            <label>
              {t("Валюта")}
              <select {...register("currency")} className="input">
                <option>TJS</option>
                <option>USD</option>
                <option>RUB</option>
              </select>
            </label>
          </div>
          {errors.amount && <p className="text-sm text-red-600">{t(errors.amount.message!)}</p>}

          <label>
            {t("Срок возврата")}
            <input {...register("due_date")} type="date" className="input" />
          </label>
          <label>
            {t("Описание")}
            <input {...register("description")} maxLength={1000} className="input" />
          </label>

          {serverError && <p role="alert" className="text-sm text-red-600">{t(serverError)}</p>}

          <div className="flex justify-end gap-3">
            <button type="button" popoverTarget="add-debt" className="cursor-pointer rounded-lg px-4 hover:bg-slate-100">{t("Отмена")}</button>
            <button disabled={isSubmitting} type="submit" className="button px-6">{t("Сохранить")}</button>
          </div>
        </form>
      </div>
    </>
  )
}

export default AddDebt
