
var findMedianSortedArrays = function(nums1, nums2) {

    if (nums1.length > nums2.length) {
        return findMedianSortedArrays(nums2, nums1);
    }

    let m = nums1.length;
    let n = nums2.length;
    let left = 0, right = m;
    let median = 0;

    while (left <= right) {
        
        let partitionX = Math.floor((left + right) / 2);
        let partitionY = Math.floor((m + n + 1) / 2) - partitionX;

   
        let maxLeftX = (partitionX === 0) ? -Infinity : nums1[partitionX - 1];
        let minRightX = (partitionX === m) ? Infinity : nums1[partitionX];

        let maxLeftY = (partitionY === 0) ? -Infinity : nums2[partitionY - 1];
        let minRightY = (partitionY === n) ? Infinity : nums2[partitionY];


        if (maxLeftX <= minRightY && maxLeftY <= minRightX) {
            if ((m + n) % 2 === 0) {
                median = (Math.max(maxLeftX, maxLeftY) + Math.min(minRightX, minRightY)) / 2;
            } else {
                median = Math.max(maxLeftX, maxLeftY);
            }
            return median;
        } else if (maxLeftX > minRightY) {
            right = partitionX - 1; 
        } else {
            left = partitionX + 1; 
        }
    }

    throw new Error("Input arrays are not sorted or invalid");
};


console.log(findMedianSortedArrays([1, 3], [2]));      
console.log(findMedianSortedArrays([1, 2], [3, 4]));   
console.log(findMedianSortedArrays([], [1]));        
