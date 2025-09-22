import { toast } from "react-toastify";
const getStoredReadList = () => {
  const storedListStr = localStorage.getItem("read-list");
  if (storedListStr) {
    const storedList = JSON.parse(storedListStr);
    return storedList;
  } else {
    return [];
  }
};
const addToReadList = (id) => {
  const storRedList = getStoredReadList();
  if (storRedList.includes(id)) {
    return toast.error("this Id Already Axist");
  } else {
    storRedList.push(id);
    const storReadItem = JSON.stringify(storRedList);
    localStorage.setItem("read-list", storReadItem);
    toast.success("This Book Added Your Read List");
  }
};
const getStorWishList = () => {
  const storWishStr = localStorage.getItem("wish-list");
  if (storWishStr) {
    const storWishList = JSON.parse(storWishStr);
    return storWishList;
  } else {
    return [];
  }
};
const addToWishList = (id) => {
  const getStorWish = getStorWishList();
  if (getStorWish.includes(id)) {
    return toast.error("This Book Already Added WishList");
  } else {
    getStorWish.push(id);
    const storWishItem = JSON.stringify(getStorWish);
    localStorage.setItem("wish-list", storWishItem);
    toast.success("This Book Added Your Wish List");
  }
};
// const removeReadList = (id) => {
//   const stored = getStoredReadList();
//   const remove = stored.filter((bookId) => bookId !== id);
//   const storRemove = JSON.stringify(remove);
//   localStorage.setItem("read-list", storRemove);
//   return remove;
// };

export { addToReadList, addToWishList, getStorWishList, getStoredReadList };
