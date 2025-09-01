import {Component} from 'react'

class NestedCheckbox extends Component {
  state = {
    selectAll: false,
    categories: [
      {
        name: 'Fruits',
        checked: false,
        children: [
          {name: 'Apple', checked: false},
          {name: 'Banana', checked: false},
          {name: 'Orange', checked: false},
        ],
      },
      {
        name: 'Vegetables',
        checked: false,
        children: [
          {name: 'Carrot', checked: false},
          {name: 'Broccoli', checked: false},
          {name: 'Potato', checked: false},
        ],
      },
    ],
  }

  handleSelectAll = () => {
    this.setState(prevState => {
      const {selectAll, categories} = prevState
      const newSelectAll = !selectAll

      const newCategories = categories.map(each => ({
        ...each,
        checked: newSelectAll,
        children: each.children.map(child => ({
          ...child,
          checked: newSelectAll,
        })),
      }))

      return {selectAll: newSelectAll, categories: newCategories}
    })
  }

  handleParentChange = parentIndex => {
    this.setState(prevState => {
      const {categories} = prevState

      const newCategories = categories.map((each, i) => {
        if (i !== parentIndex) return each

        const newChecked = !each.checked
        return {
          ...each,
          checked: newChecked,
          children: each.children.map(child => ({
            ...child,
            checked: newChecked,
          })),
        }
      })

      const allSelected = newCategories.every(j => j.checked)

      return {categories: newCategories, selectAll: allSelected}
    })
  }

  handleChildChange = (parentIndex, childIndex) => {
    this.setState(prevState => {
      const {categories} = prevState

      const newCategories = categories.map((each, i) => {
        if (i !== parentIndex) return each

        const newChildren = each.children.map((child, j) =>
          j === childIndex ? {...child, checked: !child.checked} : child,
        )

        const parentChecked = newChildren.every(c => c.checked)

        return {
          ...each,
          children: newChildren,
          checked: parentChecked,
        }
      })

      const allSelected = newCategories.every(j => j.checked)

      return {categories: newCategories, selectAll: allSelected}
    })
  }

  render() {
    const {categories, selectAll} = this.state

    return (
      <div>
        <label>
          <input
            type="checkbox"
            checked={selectAll}
            onChange={this.handleSelectAll}
          />
          Select All
        </label>

        <div style={{marginTop: '10px'}}>
          {categories.map((parent, pIndex) => (
            <div key={parent.name} style={{marginBottom: '10px'}}>
              <label>
                <input
                  type="checkbox"
                  checked={parent.checked}
                  onChange={() => this.handleParentChange(pIndex)}
                />
                {parent.name}
              </label>

              <div style={{marginLeft: '20px'}}>
                {parent.children.map((child, cIndex) => (
                  <label key={child.name} style={{marginRight: '10px'}}>
                    <input
                      type="checkbox"
                      checked={child.checked}
                      onChange={() => this.handleChildChange(pIndex, cIndex)}
                    />
                    {child.name}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
}

export default NestedCheckbox
