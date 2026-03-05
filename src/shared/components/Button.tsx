
interface ButtonProps {
    view: "overview" | "dashboard"
    onSelect: (view: "overview" | "dashboard") => void
    children: React.ReactNode
}

export default function Button({ view, onSelect, children }: ButtonProps) {
    return (
        <button onClick={() => onSelect(view)}>
        {children}
        </button>
    )
}