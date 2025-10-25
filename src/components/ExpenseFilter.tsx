import { categories } from "../data/setValues";

interface Props {
    onSelect : (category : string) => void;
}

export function ExpenseFilter({onSelect} : Props) {
    return(
        <>
        <div className="mb-3">
            <select onChange={(event) => onSelect(event.target.value)} className="form-select">
                <option value="">Filter by Category</option>
                {categories.map(each_category => <option key = {each_category} >{each_category}</option>)}
            </select>
        </div>
        </>
    )
}