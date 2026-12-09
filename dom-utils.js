/**
 * 
 * @param {HTMLElement} element 
 * @param {boolean} visible 
 * @returns visible
 */
export function setVisibility(element, visible) {
    element.style.visibility = visible ? "visible" : "hidden";
    return visible;
}

/**
 * 
 * @param {HTMLElement} element 
 * @param {boolean} visible 
 * @returns visible
 */
export function setDisplay(element, visible) {
    element.style.display = visible ? "block" : "none";
    return visible;
}

/**
 * 
 * @param {HTMLElement} parent 
 * @param {string} tagName 
 * @returns 
 */
export function createChild(parent, tagName) {
    const child = document.createElement(tagName);
    parent.appendChild(child);
    return child;
}
