import axios from "axios";

const apis = {
    GET_CHILD: 'parent/get-children',
    UPDATE_PARENT: 'parent/update-parent',
    ADD_CHILD: 'parent/add-child',
    UPDATE_CHILD: 'parent/update-child',
    UPDATE_CHILD_IMG: 'parent/update-child-image',

    // Fetch all children
    getChildren: async () => {
        return axios.get(apis.GET_CHILD);
    },

    // Update parent details
    updateParent: async (parentData) => {
        return axios.put(apis.UPDATE_PARENT, parentData);
    },

    // Add a new child
    addChild: async (childData) => {
        return axios.post(apis.ADD_CHILD, childData);
    },

    // Update a child's details
    updateChild: async (childData) => {
        return axios.put(apis.UPDATE_CHILD, childData);
    },

    // Update a child's image
    updateChildImg: async (childId, imageData) => {
        // You can change the body/params as needed
        return axios.put(apis.UPDATE_CHILD_IMG, { childId, imageData });
    },
};

export default apis;