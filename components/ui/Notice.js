
export default function Notice({ type = "info", withIcon = "true", children }) {
    const styles = {
        info: {
            bg: "bg-blue-100 dark:bg-blue-400/10",
            border: "border-blue-300 dark:border-blue-300/10",
            iconColor: "stroke-blue-700 dark:stroke-blue-400",
            icon: (
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
                />
            )
        },
        warning: {
            bg: "bg-yellow-100 dark:bg-yellow-400/10",
            border: "border-yellow-300 dark:border-yellow-300/10",
            iconColor: "stroke-yellow-700 dark:stroke-yellow-500",
            icon: (
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3.75m0 3.75h.008v.008H12v-.008ZM21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
            )
        },
        error: {
            bg: "bg-red-100 dark:bg-red-400/10",
            border: "border-red-300 dark:border-red-300/10",
            iconColor: "stroke-red-700 dark:stroke-red-500",
            icon: (
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v2.25m0 3h.008v.008H12v-.008Zm-9-3a9 9 0 1 1 18 0 9 9 0 0 1-18 0Z"
                />
            )
        },
        success: {
            bg: "bg-green-100 dark:bg-green-400/10",
            border: "border-green-300 dark:border-green-300/10",
            iconColor: "stroke-green-700 dark:stroke-green-500",
            icon: (
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75 10 17.25 19.5 6.75"
                />
            )
        }
    };

    const style = styles[type] || styles.info;

    return (
        <div className="flex flex-col items-center justify-center">
            <div className={`flex items-center gap-4 rounded-lg p-6 shadow-md outline outline-black/5 dark:bg-gray-800 ${style.bg} ${style.border}`}>

                {withIcon && (

                <span className={`inline-flex shrink-0 rounded-full border p-2 ${style.border} ${style.bg}`}>
                  <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className={`size-6 ${style.iconColor}`}
                  >
                    {style.icon}
                  </svg>
                </span>
                )}

                <div className="text-gray-700 dark:text-gray-400">{children}</div>
            </div>
        </div>
    );
}
