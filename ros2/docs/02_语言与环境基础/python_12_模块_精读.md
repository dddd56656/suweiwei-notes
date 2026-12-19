# Python 12｜模块与包（逐页逐句精读）

> 源文件：`2 ROS2语言基础/python/文档/12_模块.pdf`（共 29 页，提取文本 14,843 字符）  
> 提取源：[12_模块.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/12_模块.txt)  
> ⚠️ **低文本/截图页声明**：本 PDF 第 **29 页**（2 字符，含 1 张图片）为截图尾页；全篇 29 页均含配图/目录树或界面截图，纯文本提取不含图中图形内容，下文已如实标注。

> [!TIP]
> **与 ROS 2 `ament_python` 功能包的直接对应关系**  
> 本篇是踏入 ROS 2 Python 工程开发的最后一块基石：一个 ROS 2 Python 包（例如 `patrol_core`、`patrol_vision`）本质上就是 **Python 包（含 `__init__.py`）+ `setup.py`/`setup.cfg` + `package.xml` + `resource/<pkg>`**！你写的所有 `rclpy` 节点模块、`core/` 算法子包、`console_scripts` 入口函数，全都建立在本篇规则之上。

---

## 第 1 页

> 原文：模块化 (module)程序设计理念  
> 模块和包概念的进化史  
> 1 Python程序由模块组成。一个模块对应python源文件，一般后缀名是：`.py`  
> 2 模块由语句组成。运行Python程序时，按照模块中语句的顺序依次执行  
> 3 语句是Python程序的构造单元，用于创建对象、变量赋值、调用函数、控制语句等  
> “量变引起质变”是哲学中一个重要的理论。……  
> 1 语句多了 → 封装到**函数**中  
> 2 函数和变量多了 → 放到**类和对象**中  
> 3 函数和类多了 → 放到**模块（`.py`）**中  
> 4 模块多了 → 放到**包（Package 目录）**中

- **精讲**：软件抽象的四级阶梯：**语句 → 函数 → 类 → 模块 → 包**（再往上就是 ROS 2 工作空间 `ros2_ws/src/` 里的一组功能包！）。

---

## 第 2 页

> 原文：❤ 大家可以清晰的看到这发展的流程，核心的哲学思想就是“量变引起质变”、“物以类聚”。同样的思路，在企业管理、人的管理中思路完全一致。大家可以举一反三。  
> 标准库模块 (standard library)  
> 与函数类似，模块也分为标准库模块和用户自定义模块。Python标准库提供了操作系统功能、网络通信、文本处理、文件处理、数学运算等基本的功能。比如：`random`(随机数)、`math`(数学运算)、`time`(时间处理)、`file`(文件处理)、`os`(和操作系统交互)、`sys`(和解释器交互)等。  
> 另外，Python还提供了海量的第三方模块，使用方式和标准库类似。功能覆盖了我们能想象到的所有领域，比如：科学计算、WEB开发、大数据、人工智能、图形系统等。  
> 为什么需要模块化编程  
> 模块(module)对应于Python源代码文件(`.py`文件)。模块中可以定义变量、函数、类、普通语句。这样，我们可以将一个Python程序分解成多个模块，便于后期的重复应用。  
> 模块化编程（Modular Programming）将一个任务分解成多个模块。每个模块就像一个积木一样，便于后期的反复使用、反复搭建。

- **精讲**：*勘误*：Python 3 标准库中并**没有**名为 `file` 的模块（文件 I/O 由内置 `open()` 和标准库 `io`/`os`/`pathlib` 提供）。

---

## 第 3 页

> 原文：模块化编程有如下几个重要优势：  
> 1 便于将一个任务分解成多个模块，实现团队协同开发，完成大规模程序  
> 2 实现代码复用。一个模块实现后，可以被反复调用  
> 3 可维护性增强  
> 实时效果反馈  
> 1. 如下关于模块的说法，错误的是：  
> A Python程序由模块组成。一个模块对应python源文件，一般后缀名是：`.py`  
> B 模块由语句组成。运行Python程序时，按照模块中语句的顺序，随机执行  
> C 模块化编程的优势：一个任务分解成多个模块，实现团队协同开发，完成大规模程序  
> D 模块化编程的优势：实现代码复用。一个模块实现后，可以被反复调用  
> 答案 1=>B

- **精讲**：模块顶层代码是按从上到下的顺序执行的，绝不是随机执行。

---

## 第 4 页

> 原文：模块化编程的流程  
> 1 设计API，进行功能描述。  
> 2 编码实现API中描述的功能。  
> 3 在模块中编写测试代码，并消除全局代码。  
> 4 使用私有函数实现不被外部客户端调用的模块函数。  
> 模块的 API和功能描述要点  
> API(Application Programming Interface 应用程序编程接口)是用于描述模块中提供的函数和类的功能描述和使用方式描述。  
> 可以通过`help(模块名)`查看模块的API。一般使用时先导入模块，然后通过`help`函数查看。  
> 【示例】导入`math`模块，并通过`help()`查看`math`模块的API：  
> 也可以在python的api文档中查询。首先进入python的安装目录下的`docs`子目录，双击打开chm文档……

```python
import math
help(math)
```

- **精讲**：*时效提示*：CHM 离线文档是早期 Windows 安装包习惯；如今查阅最新权威 API 文档请直接访问 `https://docs.python.org/3/`。在 ROS 2 开发中，“先设计接口（`.msg`/`.srv`/`.action` 和核心类 API），再写实现与 `pytest`”就是第 1~3 步的工程化升级版！

---

## 第 5 页

> 原文：【示例】设计计算薪水模块的API  
> 如上模块只有功能描述和规范，需要编码人员按照要求实现编码。我们可以通过 `__doc__` 可以获得模块的文档字符串的内容。源代码如下：

```python
#encoding=utf-8
"""
本模块用于计算公司员工的薪资
"""
company = "北京尚学堂"
def yearSalary(monthSalary):
    """根据传入的月薪，计算出年薪"""
    pass
def daySalary(monthSalary):
    """根据传入的月薪，计算出每天的薪资"""
    pass
```

- **精讲**：模块第一条三引号字符串会自动成为 `module.__doc__`，函数第一条三引号字符串成为 `func.__doc__`。这就是 PEP 257 docstring 规范——写 ROS 2 功能包时，`ament_pep257` 检查工具就会看你的文档字符串！

---

## 第 6 页

> 原文：运行结果：  
> `本模块用于计算公司员工的薪资`  
> `根据传入的月薪，计算出年薪`  
> 模块的创建和测试代码  
> 每个模块都有一个名称，通过特殊变量 `__name__` 可以获取模块的名称。在正常情况下，模块名字对应源文件名。仅有一个例外，就是当一个模块被作为程序入口时（主程序、交互式提示符下），它的 `__name__` 的值为 `"__main__"` 。我们可以根据这个特点，将模块源代码文件中的测试代码进行独立的处理。例如：  
> 【示例】通过 `__name__ == "__main__"` 独立处理模块的测试代码

```python
#encoding=utf-8
import salary
print(salary.__doc__)
print(salary.yearSalary.__doc__)
```

```python
import math
print(math.__name__)    #输出'math'
```

（测试模块示例开头：）
```python
#encoding=utf-8
"""
本模块用于计算公司员工的薪资
"""
company = "北京尚学堂"
def yearSalary(monthSalary):
```

- **精讲**：**必背习语**：`if __name__ == "__main__":`！当文件被直接 `python foo.py` 运行时，条件为 `True`；当它被别的模块 `import foo` 或被 ROS 2 `console_scripts` 导入调用 `main()` 时，条件为 `False`，测试代码不会误执行！

---

## 第 7 页

> 原文：模块文档字符串和 API设计  
> 我们可以在模块的第一行增加一个文档字符串，用于描述模块的相关功能。然后，通过 `__doc__` 可以获得文档字符串的内容。  
> 【示例】模块文档字符串示例以及导入后如何读取文档字符串  
> 运行结果：  
> `本模块实现根据月薪计算各种薪水的功能`  
> `根据月薪，计算年薪`

（接第 6 页测试模块：）
```python
    """根据传入的月薪，计算出年薪"""
    return monthSalary*12
def daySalary(monthSalary):
    """根据传入的月薪，计算出每天的薪资"""
    return monthSalary/22.5      #国家规定每个月的平均工作日是22.5
if __name__ == "__main__":       #测试代码
    print(yearSalary(3000))
    print(daySalary(3000))
```

```python
#encoding=utf-8
import MySalary
print(MySalary.__doc__)
print(MySalary.yearSalary.__doc__)
```

- **精讲**：*小细节*：(1) 原第 6 页导入的是 `salary`，本页写的是 `MySalary`（两处模块名与docstring 文字略有差异）；(2) 注释中“22.5”为早期说法，我国法定月计薪天数现为 **21.75 天**（月工作日 20.83 天）。

---

## 第 8 页

> 原文：在正常情况下，模块名字对应源文件名。仅有一个例外，就是当一个模块被作为程序入口时（主程序、交互式提示符下），它的 `__name__` 的值为 `__main__` 。我们可以根据这个特点，将模块源代码文件中的测试代码进行独立的处理。  
> 实时效果反馈  
> 1. 如下关于模块的说法，错误的是：  
> A 可以通过`help(模块名)`查看模块的API  
> B 通过 `__doc__` 可以获得模块的文档字符串的内容  
> C 通过特殊变量 `__name__` 可以获取模块的名称，所有情况下，模块名字对应源文件名  
> D 当模块被作为程序入口时（主程序、交互式提示符下），`__name__` 是 `__main__`  
> 答案 1=>C  
> 模块的导入  
> 模块化设计的好处之一就是“代码复用性高”。写好的模块可以被反复调用，重复使用。模块的导入就是“在本模块中使用其他模块”。  
> `import`语句导入

- **精讲**：**ROS 2 节点文件标准收尾**：
  ```python
  def main(args=None):
      rclpy.init(args=args)
      ...

  if __name__ == '__main__':
      main()
  ```
  为什么既要写 `def main(args=None):` 又要写 `if __name__ == '__main__':`？因为 **`ros2 run pkg node`** 调用的是 `setup.py` 里 `console_scripts` 指向的 `pkg.node:main` 函数（导入方式，不走 `__main__`），而直接 `python3 node.py` 调试时走的是 `__main__`！

---

## 第 9 页

> 原文：`import` 加载的模块分为四种类型：  
> 1 使用python编写的代码 `.py`文件  
> 2 已被编译为共享库或 DLL 的C或C++扩展  
> 3 一组模块的包  
> 4 使用C编写并链接到python解释器的内置模块  
> 我们一般通过 `import` 语句实现模块的导入和使用，`import` 本质上是使用了内置函数 `__import__()` 。  
> 当我们通过 `import` 导入一个模块时，python解释器进行执行，最终会生成一个对象，这个对象就代表了被加载的模块。

```python
import 模块名                  #导入一个模块
import 模块1, 模块2            #导入多个模块
import 模块名 as 模块别名       #导入模块并使用新名字
```

```python
import math
print(id(math))
print(type(math))
print(math.pi)    #通过math.成员名来访问模块中的成员
```

```text
31840800
<class 'module'>
```

- **精讲**：PEP 8 推荐**每行只 `import` 一个模块**（不要把多个无关模块塞一行）。常见约定别名如 `import numpy as np`、`import cv2`、`import yaml`。

---

## 第 10 页

> 原文：由上，我们可以看到 `math` 模块被加载后，实际会生成一个 `module` 类的对象，该对象被 `math` 变量引用。我们可以通过 `math` 变量引用模块中所有的内容。  
> `from...import`导入  
> `from 模块名 import 成员1, 成员2, ...`  
> `from 模块名 import *`  
> ⚠ 尽量避免 `from 模块名 import *` 这种写法。`*` 它表示导入模块中所有的不是以下划线 `_` 开头的名字都导入到当前位置。但你不知道你导入什么名字，很有可能会覆盖掉你之前已经定义的名字。而且可读性极其的差。一般生产环境中尽量避免使用，学习时没有关系。  
> 【示例】使用`from...import`导入模块指定的成员

```python
import math as m
#import math
#m = math
print(m.sqrt(4)) #开方运算
```

- **精讲**：**ROS 2 常见规范**：从 `geometry_msgs.msg import Twist`、`from rclpy.node import Node` 这种显式导入最清晰；**严禁 `from rclpy import *`** 或类似通配导入，不仅会污染命名空间，还会让 `flake8`/IDE 无法做静态检查。

---

## 第 11 页

> 原文：`import`语句和 `from...import`语句的区别  
> `import` 导入的是模块。`from...import` 导入的是模块中的函数/类。  
> ❤ 如果进行类比的话，`import` 导入的是“文件”，我们要使用该“文件”下的内容，必须前面加“文件名称”。`from...import` 导入的是文件下的“内容”，我们直接使用这些“内容”即可，前面再也不需要加“文件名称”了。  
> 我们自定义一个模块 `calculator.py` ：  
> 我们在另一个模块 `test.py` 测试：

```python
from math import pi,sin
print(sin(pi/2))    #输出1.0
```

```python
"""一个实现四则运算的计算器"""
def add(a,b):
    return a+b
def minus(a,b):
    return a-b
class MyNum():
    def print123(self):
        print(123)
```

- **精讲**：**新手头号大坑：文件命名遮蔽（Shadowing）！** 千万别把自己的练习脚本命名为 `math.py`、`random.py`、`csv.py`、`rclpy.py`、`numpy.py` 或 `yaml.py`——因为 Python 优先从当前目录找模块，你 `import yaml` 时导入的是你自己的文件，直接报诡异的 `AttributeError`！（也尽量别叫 `test.py`。）

---

## 第 12 页

> 原文：实时效果反馈  
> 1. 如下关于模块导入的说法，错误的是：  
> A 通过 `import` 语句实现多次导入一个模块，只会生成一个模块对象  
> B `import` 导入模块时，最终不会生成一个代表该模块的对象  
> C `import` 导入的是模块。  
> D `from...import` 导入的是模块中的函数/类。  
> 答案 1=>B  
> `__import__()` 动态导入

（接第 11 页 `test.py` 示例：）
```python
import calculator
a = calculator.add(30,40)
# add(100,200)      #不加模块名无法识别
print(a)
```

```python
from calculator import *
a = add(100,200)    #无需模块名，可以直接引用里面的函数/类
print(a)
b = MyNum()
b.print123()
```

- **精讲**：模块本身是“一等对象”（`<class 'module'>`），首次导入后缓存在 `sys.modules` 字典里。

---

## 第 13 页

> 原文：`import` 语句本质上就是调用内置函数 `__import__()` ，我们可以通过它实现动态导入。给 `__import__()` 动态传递不同的参数值，就能导入不同的模块  
> 【示例】使用 `__import__()` 动态导入指定的模块  
> 注意：一般不建议我们自行使用 `__import__()` 导入，其行为在python2和python3中有差异，会导致意外错误。如果需要动态导入可以使用 `importlib` 模块  
> 模块的加载问题  
> 当导入一个模块时，模块中的代码都会被执行。不过，如果再次导入这个模块，则不会再次执行。……“只导入一次 import-only-once”就成了一种优化。一个模块无论导入多少次，这个模块在整个解释器进程内有且仅有一个实例对象。  
> `test02.py` 的源代码:

```python
s = "math"
m = __import__(s)   #导入后生成的模块对象的引用给变量m
print(m.pi)
```

```python
import importlib
a = importlib.import_module("math")
print(a.pi)
```

```python
print("test模块被加载了...")
```

- **精讲**：动态加载插件/模块一律用标准库 **`importlib.import_module()`**。而且记住模块顶层只该放定义，不要在模块导入时自动执行耗时任务或打开硬件串口（否则 `pytest` 一 `import` 就炸了！）。

---

## 第 14 页

> 原文：`test03.py` 的源代码：  
> 重新加载  
> 有时候我们确实需要重新加载一个模块，这时候可以使用：`importlib.reload()` 方法：  
> 实时效果反馈  
> 1. 如下关于模块的加载，说法错误的是：  
> A 导入模块时，模块中的代码都会被执行。如果再次导入这个模块，会再次执行  
> B 一个模块无论导入多少次，这个模块在整个解释器进程内有且仅有一个实例对象  
> C ……“只导入一次 import-only-once”……  
> D ……可以使用：`importlib.reload()` 方法  
> 答案 1=>A

```python
import test02   #会执行test02模块中的语句
import test02   #不会再执行test02模块中的语句
```

```python
import test02
import test02
print("####")
import importlib
importlib.reload(test02)
```

- **精讲**：`importlib.reload()` 多用于交互式 Jupyter/IPython 调试；正式运行中的 ROS 2 节点修改代码后，应重新 `colcon build`（若用 `--symlink-install` 则改纯 `.py` 文件只需重启节点即可生效！）。

---

## 第 15 页

> 原文：包 package的使用  
> 包 (package)的概念和结构  
> 当一个项目中有很多个模块时，需要再进行组织。我们将功能类似的模块放到一起，形成了“包”。本质上，“包”就是一个必须有 `__init__.py` 的文件夹。典型结构如下：  
> 包下面可以包含“模块(module)”，也可以再包含“子包(subpackage)”。就像文件夹下面可以有文件，也可以有子文件夹一样。  
> 上图中，`a` 是上层的包，下面有一个子包：`aa` 。可以看到每个包里面都有 `__init__.py` 文件。

- **精讲**：*注：原 PDF 此处含包目录树示意图（纯文本未提取）。*  
  *补充*：虽然 Python 3.3+ 支持无 `__init__.py` 的“命名空间包（PEP 420）”，但在 **ROS 2 `ament_python` 包**中，`setup.py` 的 `find_packages()` 仍**必须靠 `__init__.py` 识别包与子包**！例如：
  ```text
  ros2_ws/src/patrol_core/
  ├── package.xml          # ROS 2 包元数据与依赖声明
  ├── setup.py             # Python 安装配置、data_files、console_scripts
  ├── setup.cfg            # 告诉 colcon 把可执行入口放到 lib/patrol_core/
  ├── resource/patrol_core # ament 索引标记文件（空文件，必须有！）
  └── patrol_core/
      ├── __init__.py
      ├── core/            # 纯 Python 算法子包（含 __init__.py）
      └── nodes/           # rclpy 节点子包（含 __init__.py）
  ```

---

## 第 16 页

> 原文：pycharm中创建包：`New --> Python package` 即可自动生成带 `__init__.py` 的包。  
> 导入包操作和本质  
> 1 `import a.aa.module_AA` → 使用时写完整路径 `a.aa.module_AA.fun_AA()`  
> 2 `from a.aa import module_AA` → `module_AA.fun_AA()`  
> 3 `from a.aa.module_AA import fun_AA` → `fun_AA()`  
> 要点：  
> 1 `from package import item` 中，`item` 可以是包、模块，也可以是函数、类、变量。  
> 2 `import item1.item2` 中，`item` 必须是包或模块，不能是其他。  
> 导入包的本质其实是“导入了包的 `__init__.py`”文件。  
> `__init__.py` 的三个核心作用：  
> 1 作为包的标识，不能删除。  
> 2 导入包实质是执行 `__init__.py` 文件，可以在 `__init__.py` 文件中做这个包的初始化、以及需要统一执行代码、批量导入

- **精讲**：在 ROS 2 里也可以利用 `__init__.py` 做适度“再导出”（如 `from .kinematics import DiffDriveKinematics`），但**注意别在包顶层 `__init__.py` 无条件 `import rclpy`**——否则纯 Python `pytest` 导入 `patrol_core.core` 时会被迫加载 `rclpy` 而失败！

---

## 第 17 页

> 原文：【示例】测试包的 `__init__.py` 文件本质用法  
> `a` 包下的 `__init__.py` 文件内容:  
> `b` 包下的 `module_B1.py` 文件中导入 `a` 包，代码如下:  
> 执行结果如下：`导入a包` / `3.141592653589793`  
> ❤ 如上测试我们可以看出python的设计者非常巧妙的通过 `__init__.py` 文件将包转成了模块的操作。  
> 实时效果反馈  
> 1. 如下关于包的说法，错误的是：  
> A ……本质上，“包”就是一个必须有 `__init__.py` 的文件夹

```python
# a/__init__.py
import turtle
import math
print("导入a包")
```

```python
# b/module_B1.py
import a
print(a.math.pi)
```

- **精讲**：*工程警告*：教学示例在 `__init__.py` 里写了 `import turtle` 和 `print(...)` 仅作演示；**实际项目切忌在 `__init__.py` 中导入 GUI 库或打印日志**（在无屏幕的机器人 Linux 上导入图形库会直接报错！）。

---

## 第 18 页

> 原文：B 导入包的本质其实是“导入了包的 `__init__.py` ”文件。  
> C `__init__.py` 作为包的标识，也可以删除  
> D 导入包实质是执行 `__init__.py` 文件，可以在 `__init__.py` 文件中做这个包的初始化  
> 答案 1=>C  
> 用 `*` 导入包  
> 这个索引由 `__init__.py` 定义 `__all__` 变量，该变量为一个列表，如 `a` 包下的 `__init__.py` 中可定义 `__all__ = ["module_A","module_A2"]`，这意味着 `from sound.effects import *` 会导入以上两个子模块；  
> ⚠ 尽管提供 `import *` 的方法，仍不建议在生产代码中使用这种写法。  
> 库 (Library)  
> Python中库是借用其他编程语言的概念，没有特别具体的定义。

- **精讲**：`__all__` 今天依然很有用——它不仅控制 `import *`，更清晰地向阅读者和静态检查工具声明**“本包的公开 API 清单”**。

---

## 第 19 页

> 原文：模块和包侧重于代码组织，有明确的定义。库强调的是功能性，而不是代码组织。我们通常将某个功能的“模块的集合”，称为库。  
> 标准库 (Standard Library)  
> 主要功能：1 文本处理 / 2 文件处理 / 3 操作系统功能 / 4 网络通信 / 5 网络协议 / 6 W3C 格式支持 / 7 其它（国际化、数学、HASH、Tkinter 等）  
> 目前学过的有：`random`（随机数）、`math`（数学）、`time`（时间）、`file`（文件操作）、`os`（操作系统交互）、`sys`（解释器交互）

- **精讲**：同第 2 页勘误：Python 3 中不存在 `file` 标准库模块。另补充 ROS 2 Python 开发者最常用的标准库：`pathlib`、`json`、`dataclasses`、`typing`、`threading`、`subprocess`、`argparse`、`logging`、`enum`。

---

## 第 20 页

> 原文：第三方扩展库的介绍  
> 强大的标准库奠定了python发展的基石，丰富和不断扩展的第三方库是python壮大的保证。我们可以进入PyPI官网（`https://pypi.org`）：可以看到发布的第三方库达到了十多万种……  
> 表 常用第三方库大汇总

- **精讲**：如今 PyPI 上的第三方包已超过 **50 万个**。下面第 21–26 页是大汇总表，精讲中会帮你划出 **ROS 2 必用核心子集**并标注过时条目。

---

## 第 21 页

> 原文：常用第三方库汇总（1/6）：  
> - **环境管理**：`Pyenv`、`Vex`、`Virtualenv`/`virtualenvwrapper`（注：表头有排版残留字符 `P`）  
> - **包管理**：`pip`、`pip-tools`、`Pipenv`、`Poetry`  
> - **包仓库**：`warehouse`、`Devpi`  
> - **分发打包**：`PyInstaller`、`Nuitka`、`py2app`、`py2exe`、`pynsist`  
> - **构建工具**：`Buildout`、`BitBake`、`Fabricate`  
> - **交互式解释器**：`IPython`、`bpython`、`Ptpython`  
> - **文件管理**：`Aiofiles`

- **精讲**：*现代补充*：ROS 2 的构建系统是 **`colcon` + `ament`**（不是 `BitBake`/`PyInstaller`）；纯 Python 项目如今越来越多使用 `pyproject.toml`（逐步替代旧版 `setup.py`）和 `uv`；但 **`ros2` 官方 Python 功能包目前仍普遍保留 `setup.py` + `setup.cfg` + `package.xml`**。

---

## 第 22 页

> 原文：常用第三方库汇总（2/6）：  
> - **文件管理（续）**：`Imghdr`、`Mimetypes`、`path.py`、`Pathlib`（3.4+标准库）、`Unipath`、`Watchdog`  
> - **日期和时间**：`Arrow`、`Chronyk`、`Dateutil`、`PyTime`、`when.py`  
> - **文本处理**：`chardet`、`Difflib`、`Fuzzywuzzy`、`Levenshtein`、`Pypinyin`、`Shortuuid`、`simplejson`、`Unidecode`、`Xpinyin`、`Pygment`、`Phonenumbers`、`Sqlparse`  
> - **特殊文本格式**：`Tablib`、`Pyexcel`

- **精讲**：*时效提示*：`imghdr` 已在 **Python 3.13 移除**；日常处理路径直接用标准库 **`pathlib`** 即可，无需再装第三方 `path.py`/`Unipath`。

---

## 第 23 页

> 原文：常用第三方库汇总（3/6）：  
> - **特殊文本格式（续）**：`python-docx`、`PDFMiner`、`Python-Markdown2`、`Csvkit`  
> - **NLP**：`NLTK`、`Jieba`、`langid.py`、`SnowNLP`、`Thulac`  
> - **下载器**：`you-get`  
> - **图像处理**：`pillow`、`imgSeek`、`face_recognition`、`python-qrcode`  
> - **OCR**：`Pyocr`、`pytesseract`  
> - **音频处理**：`Audiolazy`、`Dejavu`、`id3reader`、`TimeSide`、`Tinytag`、`Mingus`

- **精讲**：**ROS 2 常用高亮**：**`Pillow`（PIL）** 处理图片、**`qrcode` / OpenCV `QRCodeDetector`** 做视觉二维码巡检（对应课程第 11 章！）。

---

## 第 24 页

> 原文：常用第三方库汇总（4/6）：  
> - **视频与 GIF**：`Moviepy`、`scikit-video`  
> - **地理位置**：`GeoDjango`、`GeoIP`、`Geopy`  
> - **HTTP**：`requests`、`httplib2`、`urllib3`  
> - **Python 数据库**：`pickleDB`、`PipelineDB`、`TinyDB`  
> - **Web 框架**：`Django`、`Flask`、`Tornado`  
> - **CMS**：`odoo-cms`、`djedi-cms`、`Opps`  
> - **电商支付**：`django-oscar`、`django-shop`、`Shoop`、`Alipay`、`Merchant`  
> - **游戏开发（始）**：`Cocos2d`

- **精讲**：做机器人上位机 Web 监控面板时，`FastAPI` / `Flask` + `requests` 是常用组合；另外 ROS 2 `rosbridge_suite` 可让浏览器直接通过 WebSocket 订阅话题。

---

## 第 25 页

> 原文：常用第三方库汇总（5/6）：  
> - **游戏开发（续）**：`Panda3D`、`Pygame`、`RenPy`  
> - **计算机视觉**：`OpenCV`、`Pyocr`、`SimpleCV`  
> - **机器学习/AI**：`TensorFlow`、`keras`、`Hebel`、`Pytorch`、`scikit-learn`、`NuPIC`  
> - **科学计算/数据分析**：`NumPy`、`Pandas`、`SciPy`、`PyMC`  
> - **代码分析/调试（始）**：`code2flow`、`Pycallgraph`、`Pylint`、`autopep8`

- **精讲**：**本表含金量最高的一页！** **ROS 2 机器人视觉与算法核心栈**：**`NumPy`**（点云/图像/矩阵运算）、**`OpenCV`（`cv2`）**（颜色/轮廓/二维码/视觉伺服）、**`SciPy`**（滤波/几何/优化）、**`PyTorch`**（目标检测/深度学习）、**`Pandas`**（离线分析 rosbag 导出数据）。（`Hebel`/`SimpleCV`/`NuPIC` 属较老或已停更项目。）

---

## 第 26 页

> 原文：常用第三方库汇总（6/6）：  
> - **代码分析/调试（续）**：`Wdb`、`Lineprofiler`、`Memory Profiler`  
> - **GUI**：`Pyglet`、`PyQt`、`Tkinter`、`wxPython`  
> - **爬虫/HTML**：`Scrapy`、`Cola`、`Grab`、`Pyspider`、`html2text`、`python-goose`  
> - **硬件编程**：`Ino`、`Pyro`、`PyUserInput`、`Pingo`  
> `PIP`模块管理工具  
> `pip` 是一个现代的，通用的Python包管理工具。提供了对 Python 包的查找、下载、安装、卸载的功能。

- **精讲**：**ROS 2 生态对应**：ROS 2 GUI 工具（`rqt`、`rviz2`）底层就是 **Qt / PyQt**；代码规范检查用的是 `pytest` + `ament_flake8` + `ament_pep257`（与 `Pylint` 理念一致）。（表内 `Ino`/`Pingo`/`Cola`/`Grab` 等均已较陈旧。）

---

## 第 27 页

> 原文：安装第三方扩展库的 2种方式  
> 1 命令行下远程安装：配置 `pip` 数据源  
> Linux 家目录：`~/.pip/pip.conf`  
> Windows 家目录：`c:/user/用户名/pip/pip.ini`  
> 其他数据源：阿里云、豆瓣、中科大、清华、华中理工、山东理工、V2EX

```ini
[global]
index-url = https://mirrors.aliyun.com/pypi/simple/

[install]
trusted-host=mirrors.aliyun.com
```

- **精讲**：*时效与安全提示*：(1) 更推荐直接命令行运行 `pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple`（第 09 篇 p.14）；(2) 豆瓣/华科/山大/V2EX 等旧源多已停服或改为跳转，**只用清华、阿里云、中科大 HTTPS 源**，尽量别用明文 `http://`；(3) 在 Ubuntu 24.04（ROS 2 Jazzy，Python 3.12）上直接对系统 Python 跑 `pip install` 会触发 PEP 668（`externally-managed-environment`）拦截，ROS 2 依赖优先用 `sudo apt install python3-xxx` 或 `rosdep` 安装！

---

## 第 28 页

> 原文：3 以安装第三方`pymysql`库为例，在命令行提示符下输入：`pip install pymysql` 即可。  
> 第二种方式：Pycharm中直接安装到项目中  
> 在Pycharm中，依次点击：`file-->setting-->Project 本项目名-->Project Interpreter` 点击 `+`，然后输入要安装的第三方库 `pymysql`，再点击按钮 `Install Package`，等待安装即可……

- **精讲**：用 GUI 装包时一定要看清顶部显示的 **Project Interpreter 路径**，确认没有装错解释器（尤其是同时装了系统 Python、pyenv、Conda 多环境时）。

---

## 第 29 页

> ⚠️ **低文本截图页**：本页提取文本仅 `29`（2 字符，含 1 张图片，无正文文字）。

- **精讲**：承接第 28 页 PyCharm `Project Interpreter` 装包步骤，原 PDF 第 29 页为安装成功确认界面截图，请直接对照原 PDF 图片查看。

---

## 本篇速查表

| 主题 | 核心规则 / 命令 | 避坑提醒 / ROS 2 对照 |
| --- | --- | --- |
| 模块与入口 | `if __name__ == "__main__": main()` | `ros2 run` 通过 `setup.py` 的 `console_scripts` 调用 `main()` |
| 导入语法 | `import mod` / `from mod import name` | **禁止 `import *`**；别把文件命名为 `math.py`/`rclpy.py`/`yaml.py` |
| 动态与重载 | `importlib.import_module()` / `reload()` | 少用 `__import__()`；ROS 2 用 `colcon build --symlink-install` |
| 包结构 | 含 `__init__.py` 的目录 | `ament_python` 必须保留 `__init__.py`、`setup.py`、`setup.cfg`、`package.xml`、`resource/<pkg>` |
| `__init__.py` 规范 | 导出公开接口 / `__all__` | 别在顶层 `__init__.py` 写 `print`、导入 GUI 或无条件导入 `rclpy` |
| ROS 2 核心库 | `NumPy`、`OpenCV`、`Pillow`、`PyYAML`、`SciPy`、`Pathlib` | Ubuntu 24.04 系统依赖优先 `apt`/`rosdep`（避免 PEP 668 冲突） |
| pip 镜像 | `pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple` | 仅用清华/阿里云/中科大 HTTPS 源 |

- **关联跳转**：[返回总索引](../00_PDF逐句精读总索引.md) ｜ 上一篇：[Python 11｜文件](./python_11_文件_精读.md)
