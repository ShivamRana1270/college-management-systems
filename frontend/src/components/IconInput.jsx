const IconInput=({icon: Icon, ...props})=>{
    return(
        <div className="relative">
            <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
            {...props}
            className="w-full pl-10 pr-3 py-2 border-grey-300 rounded-lg focus:outline-none focus:ring--2 focus:ring-blue-500"
            />

        </div>
    );
};

export default IconInput;