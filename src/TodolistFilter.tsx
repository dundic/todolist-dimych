
export type filterValueType = 'all' | 'active' | 'completed'
type PropsType = {
    filterValue: filterValueType
    onFilterChange: (filterValue: filterValueType) => void
}

export function TodolistFilter(props: PropsType){

    const selectedButton = { border: '2px solid #C4A484'}


    return <div>
        <input placeholder={'Search by title'}/>
        <button style={ props.filterValue === 'all' ? selectedButton : {}} onClick={() => {props.onFilterChange('all')}}>All</button>
        <button style={ props.filterValue === 'active' ? selectedButton : {}} onClick={() => {props.onFilterChange('active')}}>Active</button>
        <button style={ props.filterValue === 'completed' ? selectedButton : {}} onClick={() => {props.onFilterChange('completed')}}>Completed</button>
    </div>
}