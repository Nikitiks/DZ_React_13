
export const requestApi = async (url) => {
    const response = await fetch("https://jsonplaceholder.typicode.com"+url);
    
    if(!response.ok){
        throw new Error('Fetch error status code: '+ response.status);
    }

    return response.json();;
}