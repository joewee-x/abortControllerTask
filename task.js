
async function fetchPosts() {
    const controller = new AbortController();

    setTimeout(() => {
        controller.abort();
    }, 2000);

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", { signal : controller.signal});

        const posts = await response.json();

        console.log(`Total number of posts: ${posts.length}`);
    } catch (error) {
        console.log(`Request was cancelled`);
    }
}

fetchPosts();