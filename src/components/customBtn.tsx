type CustomBtnProps = {
    lable: string;
    onClick: () => void;
}
export const CustomBtn = (props: CustomBtnProps) => {
    const { lable, onClick } = props

    return(
        <button type='button' className='text-white bg-[#ed7720] p-3 rounded-md' onClick={onClick}>{lable}</button>
    )
}