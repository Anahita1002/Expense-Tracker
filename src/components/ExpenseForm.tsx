import { categories } from "../data/setValues";
import {useForm} from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Expense } from "../data/setValues";

const schema = z.object({
    id : z.number().optional(),
    Description : z.string({message : "Description is required"}).min(3, {message : "Description should be at least 3 characters long"}),
    Amount : z.number({message : "Amount is required"}).min(0.01),
    Category : z.enum(categories)
})

interface Props {
    input_data : {(data : Expense) : void};
}

export function ExpenseForm({input_data} : Props) {

const {register, handleSubmit, formState : {errors, isValid}} = useForm<Expense>({resolver : zodResolver(schema)});

  return (
    <>
      <form onSubmit = {handleSubmit(input_data)} action="">
        <div className="mb-3">
          <label htmlFor="Description" className="form-label">
            Description
          </label>
          <input {...register("Description")} id="Description" className="form-control" />
          {errors.Description && <p className="text-danger">{errors.Description.message}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="Amount" className="form-label">
            Amount
          </label>
          <input {...register("Amount", {valueAsNumber : true})} id="Amount" className="form-control" />
          {errors.Amount && <p className="text-danger">{errors.Amount.message}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="Categories" className="form-label">
            Categories
          </label>
          <select {...register("Category")} id="Categories" className="form-select">
            <option value="">Select a category</option>
            {categories.map(category => <option key = {category} value = {category}>{category}</option>)}
          </select>
          {errors.Category && <p className="text-danger">{errors.Category.message}</p>}
        </div>
        <div className="mb-3">
        <button disabled = {!isValid} type="submit" className="btn btn-success">
          Submit
        </button>
        </div>
      </form>
    </>
  );
}
