import { ActivityIndicator } from 'react-native'

const PaginationLoader = ({ isLoader = false }) => {
    return (
        <>
            {isLoader && <ActivityIndicator />}
        </>
    )
}

export default PaginationLoader