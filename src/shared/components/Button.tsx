interface ButtonProps {
    view: "overview" | "dashboard"
    onSelect: (view: "overview" | "dashboard" | "users" | "database") => void
    iconUrl: string
    children: React.ReactNode
    isActive?: boolean // добавляем опциональный пропс для активного состояния
}

export default function Button({ view, onSelect, children, iconUrl, isActive }: ButtonProps) {
    return (
        <button 
            onClick={() => onSelect(view)}
            className={isActive ? "active" : ""} 
        >
            <img src={iconUrl} alt="iconUrl" />
            {children}
        </button>
    )
}