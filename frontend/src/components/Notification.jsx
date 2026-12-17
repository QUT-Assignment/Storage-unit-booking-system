const notification = ({ message, type }) => {
    if (!message) return null;

    return (
        <div
            className={`p-3 rounded mb-4 ${
                type === 'success'
                    ? 'bg-green-100 border border-green-300 text-green-700'
                    : 'bg-red-100 border border-red-300 text-red-700'
            }`}
            role={type === 'error' ? 'alert' : 'status'}
        >
            {message}
        </div>
    );
};

export default notification;
