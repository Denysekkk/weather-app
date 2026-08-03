
const Button = ({ onClick, children }) => {
    const isImage = typeof children === 'string' && (children.endsWith('.png') || children.endsWith('.svg') || children.endsWith('.jpg') || children.endsWith('.jpeg'));
    return (
        <button onClick={onClick}>
            {isImage ? (
                <img src={children} alt="search" width="40" height="40" />
            ) : (
                <span className="button-icon">{children}</span>
            )}
        </button>
    )
}

export default Button;