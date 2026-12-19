# Python 07｜面向对象基础（逐页逐句精读）

> 源文件：`2 ROS2语言基础/python/文档/07_面向对象基础.pdf`（共 44 页，提取文本 17,708 字符）  
> 提取源：[07_面向对象基础.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/07_面向对象基础.txt)  
> 说明：本文严格按 PDF 页码 `## 第 1 页` ~ `## 第 44 页` 逐页对照。每页保留原文核心句/列表/代码，紧随其后给出通俗精讲与 **ROS 2 `rclpy` 实战对照**。注：原 PDF 的 44 页均含图片（多为排版插图、内存示意图或运行截图），纯文本提取不包含图中图形内容，涉及图示处已如实标注。

---

## 第 1 页

> 原文：面向对象简介  
> Python完全采用了面向对象的思想，是真正面向对象的编程语言，完全支持面向对象的基本功能，例如：继承、多态、封装等。  
> Python中，一切皆对象。我们在前面学习的数据类型、函数等，都是对象。  
> 面向对象（Object oriented Programming，OOP）编程的思想主要是针对大型软件设计而来的。  
> 面向对象编程使程序的扩展性更强、可读性更好，使编程可以像搭积木一样简单。

- **精讲**：OOP（Object-Oriented Programming）三大支柱是**封装、继承、多态**。Python 里连整数 `10`、函数 `def foo()`、类本身都是对象。
- **ROS 2 对照**：写 `rclpy` 节点时，最标准的写法就是定义一个继承自 `Node` 的类（如 `class PatrolNode(Node):`），把发布者、订阅者、定时器、状态变量都“装”进这个节点对象里。

---

## 第 2 页

> 原文：面向对象编程将数据和操作数据相关的方法封装到对象中，组织代码和数据的方式更加接近人的思维，从而大大提高了编程的效率。  
> ❤ Python支持面向过程、面向对象、函数式编程等多种编程范式。  
> 面向过程和面向对象思想  
> 面向过程和面向对象的区别  
> 面向过程和面向对象都是对软件分析、设计和开发的一种思想,它指导着人们以不同的方式去分析、设计和开发软件。C语言是一种典型的面向过程语言，Java是一种典型的面向对象语言。

- **精讲**：Python 是多范式语言——小脚本可以直接写面向过程，大项目用面向对象，数据处理偶尔用函数式（如 `map`/`lambda`）。把“数据（属性）+ 操作数据的函数（方法）”打包在一起，就是封装最直观的体现。

---

## 第 3 页

> 原文：面向过程是什么？  
> 面向过程适合简单、不需要协作的事务，重点关注如何执行。面向过程时，我们首先思考“怎么按步骤实现？”。比如，如何开车？我们很容易就列出实现步骤：  
> 比如：把大象装冰箱分几步？  
> 但是当我们思考比较复杂的设计任务时，比如“如何造车？”，就会发现列出1234这样的步骤，是不可能的。那是因为，造车太复杂，需要很多协作才能完成。此时面向对象思想就应运而生了。  
> 面向对象是什么？

- **精讲**：面向过程是“步骤清单”（第一步打开冰箱门、第二步放进去、第三步关门），适合简单任务；系统变复杂后（例如自动驾驶机器人），只列线性步骤会迅速失控。  
- *注：原页此处配有示意图（纯文本提取未含图片），标题“面向对象是什么？”引出下一页。*

---

## 第 4 页

> 原文：面向对象(Oriented-Object)思想更契合人的思维模式。我们首先思考的是"怎么设计这个事物？”。比如思考造车，我们就会先思考“车怎么设计？”，而不是“怎么按步骤造车的问题”。这就是思维方式的转变。  
> 天然的，我们就会从“车由什么组成”开始思考：  
> 为了协作，我们找轮胎厂完成制造轮胎的步骤，发动机厂完成制造发动机的步骤；这样，发现大家可以同时进行车的制造，最终进行组装，大大提高了效率。  
> 具体到轮胎厂的一个流水线操作，仍然是有步骤的，还是离不开执行者、离不开面向过程！  
> 面向对象可以帮助我们从宏观上把握、从整体上分析整个系统。但是，具体到实现部分的微观操作（就是一个个方法），仍然需要面向过程的思路去处理。  
> 我们千万不要把面向过程和面向对象对立起来。他们是相辅相成 的。面向对象离不开面向过程！

- **精讲**：注意原文英文拼写笔误 `(Oriented-Object)`，标准写法是 **Object-Oriented**。造车类比极其精准：宏观拆解模块（雷达、底盘、视觉、导航）靠 OOP，每个方法内部的计算步骤（例如算欧氏距离、PID 输出）依然靠面向过程。
- **ROS 2 对照**：整个 `patrol_bot` 机器人系统按职责拆成多个节点类（安全看门狗、巡检状态机、视觉检测、硬件适配），每个回调函数内部再按步骤处理数据。

---

## 第 5 页

> 原文：面向对象和面向过程总结  
> 1 都是解决问题的思维方式，都是代码组织的方式。  
> 2 面向过程是一种“执行者思维"，解决简单问题可以使用面向过程  
> 3 面向对象是一种“设计者思维”，解决复杂、需要协作的问题可以使用面向对象  
> 面向对象离不开面向过程：  
> 宏观上：通过面向对象进行整体设计  
> 微观上：执行和处理数据，仍然是面向过程  
> 实时效果反馈  
> 1. 如下关于 python中，面向对象的说法，错误的是：  
> A python中，一切都是对象  
> B python中，不是所有的都是对象。比如：数字就不是对象。  
> C 面向过程是一种“执行者思维"，解决简单问题可以使用面向过程  
> D 面向对象是一种“设计者思维”，解决复杂、需要协作的问题可以使用面向对象  
> 答案 1=>B  
> 对象的进化

- **精讲**：Python 中数字也是对象（`int`/`float` 类实例，有自己的方法如 `(10).bit_length()`），所以 B 错。“对象的进化”引出第 6–7 页。

---

## 第 6 页

> 原文：随着编程面临的问题越来越复杂，编程语言本身也在进化，从主要处理简单数据开始，随着数据变多进化“数组”；数据类型变复杂，进化出了“结构体”；处理数据的方式和逻辑变复杂，进化出了“对象”。

- **精讲**：数据组织形式的四级演进：**单个值 → 数组（同类型集合） → 结构体（异类型数据打包） → 对象（异类型数据 + 方法打包）**。

---

## 第 7 页

> 原文：1 简单数据 像30,40，50.4等这些数字，可以看做是简单数据。最初的计算机编程，都是像这样的数字。  
> 2 C语言中的数组 将同类型的数据放到一起。比如：整数数组 [20,30,40] ，浮点数数组 [10.2, 11.3, 12.4] ，字符串数组： [“aa”,”bb”,”cc”]  
> ⚠ 上面的[20,30,40]不是python中的列表，是C语言中的数组  
> 3 C语言中的结构体 将不同类型的数据放到一起，是C语言中的数据结构。比如：  
> 4 对象 将不同类型的数据、方法（即函数）放到一起，就是对象。比如：

```c
struct resume{
    int age;
    char name[10];
    double salary;
};
```

- **精讲**：C 语言 `struct` 只把字段打包在一起，没有附带函数；Python 里的 `class` 把字段（属性）和函数（方法）封装在一起。注意原文用 `[20,30,40]` 只是概念示意（C 语法实际数组初始化用 `{20, 30, 40}`）。

---

## 第 8 页

> 原文：类的定义

```python
class Student:
    company = "SXT"     #类属性
    count = 0           #类属性
    def __init__(self,name,score):
        self.name = name         #实例属性
        self.score = score
        Student.count = Student.count+1
    def say_score(self):           #实例方法
        print("我的公司是：",Student.company)
        print(self.name,'的分数是：',self.score)
```

- **精讲**：这是贯穿本章的核心示例模板：
  - `company`、`count` 写在类体里、方法外，叫**类属性**（全班共享一份）；
  - `self.name`、`self.score` 写在 `__init__` 里、挂在 `self` 上，叫**实例属性**（每个学生各自一份）；
  - `say_score(self)` 是**实例方法**。
- **ROS 2 对照**：`class MockRobotNode(Node):` 中，话题名/常量可作为类属性，而 `self.pub_odom`、`self.x`、`self.y`、`self.timer` 都是实例属性。

---

## 第 9 页

> 原文：类可以看做是一个模版，或者图纸，系统根据类的定义来造出对象。我们要造一个汽车，怎么样造？类就是这个图纸，规定了汽车的详细信息，然后根据图纸将汽车造出来。  
> 类：我们叫做 class 。 对象：我们叫做 object , instance (实例)。以后我们说某个类的对象，某个类的实例。是一样的意思。  
> 我们把对象比作一个“饼干”，类就是制造这个饼干的“模具”。

- **精讲**：“模具 vs 饼干”、“图纸 vs 汽车”是最容易理解的比喻。以后听到“实例化（instantiate）”，意思就是用模具压出一块具体饼干。*注：本页原 PDF 含配图（纯文本未提取）。*

---

## 第 10 页

> 原文：属性和方法  
> 我们通过类定义数据类型的属性（数据）和方法（行为）,也就是说，“类将行为和状态打包在一起”。  
> 对象是类的具体实体，一般称为“类的实例”。类看做“饼干模具”，对象就是根据这个“模具”制造出的“饼干”。  
> 从一个类创建对象时，每个对象会共享这个类的行为（类中定义的方法），但会有自己的属性值（不共享状态）。更具体一点：“方法代码是共享的，属性数据不共享”。

- **精讲**：记住这句金句——**“方法代码共享，属性数据隔离”**。创建 100 个 `Student` 对象，内存里只存一份 `say_score` 函数代码，但每个对象各自保存自己的 `name` 和 `score`。

---

## 第 11 页

> 原文：❤ Python中，“一切皆对象”。类也称为“类对象”，类的实例也称为“实例对象”。  
> 定义类的语法格式如下：  
> 要点如下：  
> 1 类名必须符合“标识符”的规则；一般规定，首字母大写，多个单词使用“驼峰原则”。  
> 2 类体中我们可以定义属性和方法  
> 3 属性用来描述数据，方法(即函数)用来描述这些数据相关的操作  
> 【操作】一个典型的类的定义

```python
class 类名:
    类体
```

- **精讲**：Python 类名遵循 **PascalCase（大驼峰）**，例如 `SafetyWatchdogNode`、`LaserScan`。函数名、变量名、模块名遵循 `snake_case`（小写+下划线）。（原 PDF 伪代码中冒号为中文全角 `：`，写代码务必使用英文半角 `:`。）

---

## 第 12 页

> 原文：pass 为空语句。就是表示什么都不做，只是作为一个占位符存在。当你写代码时，遇到暂时不知道往方法或者类中加入什么时，可以先用pass占位，后期再补上。

```python
class Student:
    def __init__(self,name,score): #构造方法第一个参数必须为self
        self.name = name         #实例属性
        self.score = score
    def say_score(self):           #实例方法
        print("{0}的分数是{1}".format(self.name,self.score))
s1 = Student('张三',80)  #s1是实例对象，自动调用__init__()方法
s1.say_score()
```

- **精讲**：`pass` 相当于代码里的“待补充占位符”，否则空类体/空函数体会报 `IndentationError`。`s1 = Student('张三', 80)` 创建对象时 Python 自动调用 `__init__`，无需手写 `s1.__init__(...)`。

---

## 第 13 页

> 原文：对象完整内存结构  
> 类是抽象的，也称之为“对象的模板”。我们需要通过类这个模板，创建类的实例对象，然后才能使用类定义的功能。  
> 我们前面说过一个Python对象包含三个部分： id （identity识别码）、 type （对象类型）、 value （对象的值）。  
> 现在，我们可以更进一步的说，一个Python对象包含如下部分：  
> 实时效果反馈  
> 1. 如下是一个典型类的定义代码和调用代码，说法错误的是：

- **精讲**：*注：原 PDF 此处包含对象内存结构示意图与题目代码截图（纯文本提取未含图片），结合第 14 页选项可知题目代码即第 12 页的 `Student` 类。* 记忆要点：对象的 `id`（地址）、`type`（指向类对象）、`value`（实例属性字典等）。

---

## 第 14 页

> 原文：A `__init__` 构造方法第一个参数可以不是self  
> B name 和 score 是属性  
> C `say_score(self)` 是方法  
> D `s1 = Student('张三',80)` , 其中s1是实例对象，自动调用 `__init__()` 方法  
> 答案 1=>A  
> `__init__` 构造方法和 `__new__` 方法  
> 初始化对象，我们需要定义构造函数 `__init__()` 方法。构造方法用于执行“实例对象的初始化工作”，即对象创建后，初始化当前对象的相关属性，无返回值。

```python
class Student:
    def __init__(self,name,score):
        self.name = name
        self.score = score
    def say_score(self):
        print("{0}的分数是{1}".format(self.name,self.score))
s1 = Student('张三',80)
s1.say_score()
```

- **精讲**：严格说，Python 中 `__init__` 第一个参数接收“新创建的实例对象”，语法上虽能改名（见第 16 页），但工程上**必须叫 `self`**，否则代码评审与 IDE 都会报错提示。另外 `__init__` 必须返回 `None`（不能 `return` 其他值，否则报 `TypeError`）。

---

## 第 15 页

> 原文：构造方法是负责初始化（装修），不是建对象(房子)  
> `__init__()` 的要点如下：  
> 1 名称固定，必须为： `__init__()`  
> 2 第一个参数固定，必须为： self 。 self 指的就是刚刚创建好的实例对象  
> 3 构造函数通常用来初始化实例对象的实例属性，如下代码就是初始化实例属性： name 和 score  
> 4 通过“类名(参数列表)”来调用构造函数。调用后，将创建好的对象返回给相应的变量。 比如： s1 = Student('张三', 80)  
> 5 `__init__()` 方法：初始化创建好的对象，初始化指的是：“给实例属性赋值”  
> 6 `__new__()` 方法: 用于创建对象，但我们一般无需重定义该方法  
> 7 如果我们不定义 `__init__` 方法，系统会提供一个默认的 `__init__` 方法。如果我们定义了带参的 `__init__` 方法，系统不创建默认的 `__init__` 方法

```python
    def __init__(self,name,score):
        self.name = name         #实例属性
        self.score = score
```

- **精讲**：“`__new__` 盖毛坯房，`__init__` 搞精装修”是非常经典的区分！
- **ROS 2 对照**：写 `class MyNode(Node):` 时，必须在自己的 `__init__` 里先写 **`super().__init__('my_node')`**，否则父类 `Node` 的句柄、时钟、日志器都没有“装修”好，后面调用 `self.create_publisher()` 会直接报错！

---

## 第 16 页

> 原文：❤ Python中的 self 相当于C++中的 self指针 ，JAVA和C#中的 this 关键字。Python中， self 必须为构造函数的第一个参数，名字可以任意修改。但一般惯例，都叫做 self  
> 实时效果反馈  
> 1. 如下关于 `__init__` 构造方法和 `__new__` 方法，说法错误的是：  
> A 通过“类名(参数列表)”来调用构造函数 `__init__()`  
> B `__init__()` 方法：用于创建对象  
> C `__new__()` 方法: 用于创建对象，但我们一般无需重定义该方法  
> D `__init__()` 方法：第一个参数固定，必须为： self 。 self 指的就是刚刚创建好的实例对象  
> 答案 1=>B  
> 实例属性和实例方法

- **精讲**：**纠错提醒**：原文说“C++中的 `self` 指针”是笔误！C++ 里对应的是 **`this` 指针**（`this->xxx`），Java/C# 也是 `this`。而且与 C++/Java 隐式传入 `this` 不同，Python 要求你在方法定义时**显式写出 `self`**。

---

## 第 17 页

> 原文：实例属性  
> 实例属性是从属于实例对象的属性，也称为“实例变量”。他的使用有如下几个要点：  
> 1 实例属性一般在 `__init__()` 方法中通过如下代码定义：`self.实例属性名 = 初始值`  
> 2 在本类的其他实例方法中，也是通过 self 进行访问：`self.实例属性名`  
> 3 创建实例对象后，通过实例对象访问：`obj01 = 类名()` / `obj01.实例属性名 = 值`（可以给已有属性赋值，也可以新加属性）

```python
class Student:
    def __init__(self,name,score):
        self.name = name    #增加name属性
        self.score = score  #增加score属性
    def say_score(self):
        self.age = 18     #增加age属性
        print("{0}的分数是{1}".format(self.name,self.score))
s1 = Student("张三",80)
s1.say_score()
print(s1.age)
s1.salary = 3000    #s1对象增加salary属性
s2 = Student("李四",90)
s2.say_score()
print(s2.age)
```

- **精讲**：Python 允许随时动态给对象挂新属性（比如 `s1.salary = 3000`），这只影响 `s1`，不影响 `s2`。但**工程最佳实践**：所有实例属性都应在 `__init__` 里先初始化好（未知值可先设为 `None`），避免像本例 `age` 那样“不先调用 `say_score()` 就访问 `s1.age` 会报 `AttributeError`”。

---

## 第 18 页

> 原文：实时效果反馈  
> 1. 如下代码，说法错误的是：  
> A name 和 score 是实例属性  
> B `say_score(self)` 是实例方法  
> C `say_score(self)` 中可以调用实例属性 name 和 score  
> D `say_score(self)` 中不可以调用实例属性 name 和 score  
> 答案 1=>D  
> 实例方法  
> 实例方法是从属于实例对象的方法。实例方法的定义格式如下：

```python
class Student:
    def __init__(self,name,score):
        self.name = name
        self.score = score
    def say_score(self):
        print(self.name,'的分数是：',self.score)
s1 = Student('张三',80)
s1.say_score()
```

- **精讲**：实例方法内部正是通过 `self` 来读写当前实例的 `name`、`score`。题干说的“如下代码”即与第 17 页相同的 `Student` 类代码。

---

## 第 19 页

> 原文：方法的调用格式如下：`对象.方法名([实参列表])`  
> 要点：  
> 1 定义实例方法时，第一个参数必须为 self 。和前面一样， self 指当前的实例对象。  
> 2 调用实例方法时，不需要也不能给 self 传参。 self 由解释器自动传参  
> 函数和方法的区别  
> 1 都是用来完成一个功能的语句块，本质一样。  
> 2 方法调用时，通过对象来调用。方法从属于特定实例对象，普通函数没有这个特点  
> 3 直观上看，方法定义时需要传递self，函数不需要  
> 实例对象的方法调用本质  
> 其他操作  
> 1 `dir(obj)` 可以获得对象的所有属性、方法  
> 2 `obj.__dict__` 对象的属性字典  
> 3 `pass` 空语句  
> 4 `isinstance（对象,类型）` 判断“对象”是不是“指定类型”  
> 实时效果反馈  
> 1. 如下代码，说法错误的是：

```python
def 方法名(self [, 形参列表]):
    函数体
```

- **精讲**：`s1.say_score()` 在解释器底层会被翻译成 `Student.say_score(s1)`——自动把 `s1` 塞给第一个参数 `self`。`dir(obj)`、`obj.__dict__`、`isinstance(obj, cls)` 是排查 ROS 2 消息对象字段和类型问题的调试神器！（*注：原 PDF 题干下方代码截图未出现在纯文本中，结合第 20 页选项可知涉及 `say_hello(self)`。*）

---

## 第 20 页

> 原文：A `say_hello(self)` 是实例方法，第一个参数必须是 self  
> B `say_hello(self)` 是实例方法，第一个参数可以不是 self  
> C `Student.say_hello(s1)` 的作用和 `s1.say_hello()` 本质是一样的  
> D 可以正常执行完毕  
> 答案 1=>B  
> 类对象、类属性、类方法、静态方法  
> 类对象  
> 我们在前面讲的类定义格式中， `class 类名：` 。实际上，当解释器执行 class 语句时，就会创建一个类对象  
> 【操作】测试类对象的生成

```python
class Student:
    def say_hello(self):
        print(self,'----',"hello")
s1 = Student()
s1.say_hello()
Student.say_hello(s1)
```

- **精讲**：这页验证了第 19 页的原理：`s1.say_hello()` 和 `Student.say_hello(s1)` 打印出完全相同的内存地址。同时引出重要概念：**类本身也是一个对象**（类型是 `type`）。

---

## 第 21 页

> 原文：执行结果如下：  
> 我们可以看到实际上生成了一个变量名就是类名 Student 的对象。我们通过赋值给新变量 Stu2 ，也能实现相关的调用。说明，确实创建了“类对象”。  
> 实时效果反馈  
> 1. 执行如下代码，说法错误的是：  
> A 只是定义了类 Student ，不会生成任何对象

```python
class Student:
    pass    #空语句
print(type(Student))
print(id(Student))
Stu2 = Student
s1 = Stu2()
print(s1)
```

```text
<class 'type'>
51686328
<__main__.Student object at 0x0000000002B5FDD8>
```

题目代码：
```python
class Student:
    pass    #空语句
Stu2 = Student
s1 = Stu2()
```

- **精讲**：`print(type(Student))` 输出 `<class 'type'>`，证明 `class Student:` 语句一执行，内存中就已经存在一个名为 `Student` 的“类对象”（模具本身）。`Stu2 = Student` 只是给这个模具贴了个别名。

---

## 第 22 页

> 原文：B 执行 class 语句时，就会创建一个类对象  
> C pass 为空语句  
> D Stu2 和 Student 变量都指向了同一个类对象  
> 答案 1=>A  
> 类属性  
> 类属性是从属于“类对象”的属性，也称为“类变量”。由于，类属性从属于类对象，可以被所有实例对象共享。  
> 类属性的定义方式：在类中或者类的外面，我们可以通过：`类名.类变量名` 来读写  
> 内存分析实例对象和类对象创建过程（重要）  
> 我们以下面代码为例，分析整个创建过程，让大家对面向对象概念掌握更加深刻：

```python
class 类名:
    类变量名 = 初始值
```

```python
class Student:
    company = "尚学堂"  # 类属性
    count = 0  # 类属性
    def __init__(self, name, score):
        self.name = name  # 实例属性
```

- **精讲**：接第 23 页看完整代码。**常见大坑**：修改类属性必须写 `Student.count += 1`，如果误写成 `self.count += 1`，会在当前实例上**新建一个同名的实例属性**去遮蔽类属性，导致其他实例看到的 `count` 没变！

---

## 第 23 页

> 原文：实时效果反馈  
> 1. 如下代码，说法错误的是：

```python
        self.score = score
        Student.count = Student.count + 1
    def say_score(self):  # 实例方法
        print("我的公司是：", Student.company)
        print(self.name, '的分数是：', self.score)
s1 = Student('高淇', 80)  # s1是实例对象，自动调用__init__()方法
s2 = Student('张三', 70)
s1.say_score()
print('一共创建{0}个Student对象'.format(Student.count))
```

- **精讲**：本页接续第 22 页代码。`s1`、`s2` 创建完成后，`Student.count` 变为 `2`。*注：原 PDF 此页配有类对象与实例对象内存示意图（纯文本未提取）。* 选项见第 24 页。

---

## 第 24 页

> 原文：A company 是类属性  
> B count 是类属性  
> C name 是实例属性  
> D score 是类属性，也是实例属性  
> 答案 1=>D  
> 类方法  
> 类方法是从属于“类对象”的方法。类方法通过装饰器 `@classmethod` 来定义，格式如下：  
> 要点如下：  
> 1 `@classmethod` 必须位于方法上面一行  
> 2 第一个 cls 必须有； cls 指的就是“类对象”本身  
> 3 调用类方法格式：`类名.类方法名(参数列表)` 。 参数列表中，不需要也不能给 cls 传值  
> 4 类方法中访问实例属性和实例方法会导致错误

```python
class Student:
    company = "SXT"     #类属性
    count = 0           #类属性

    def __init__(self,name,score):
        self.name = name         #实例属性
        self.score = score
```

```python
@classmethod
def 类方法名(cls [, 形参列表]):
    方法体
```

- **精讲**：`score` 只在 `__init__` 里通过 `self.score` 绑定，因此只是实例属性。`@classmethod` 最常见的工程用途是写**替代构造函数（工厂方法）**，例如 `Pose.from_yaml(path)` 或 `Config.from_dict(data)`。

---

## 第 25 页

> 原文：5 子类继承父类方法时，传入 cls 是子类对象，而非父类对象(⚠ 讲完继承再说)  
> 【操作】类方法使用测试  
> 静态方法  
> Python中允许定义与“类对象”无关的方法，称为“静态方法”。  
> “静态方法”和在模块中定义普通函数没有区别，只不过“静态方法”放到了“类的名字空间里面”，需要通过“类调用”。  
> 静态方法通过装饰器`@staticmethod`来定义，格式如下：

```python
class Student:
    company = "SXT"     #类属性

    @classmethod
    def printCompany(cls):
        print(cls.company)

Student.printCompany()
```

- **精讲**：区分三种方法只需看第一个参数：
  - 实例方法：第一个参数 `self`（实例）→ 读写实例状态；
  - 类方法 `@classmethod`：第一个参数 `cls`（类）→ 读写类属性、做工厂方法；
  - 静态方法 `@staticmethod`：**没有** `self`/`cls` → 纯工具函数，只是顺手放进类的命名空间里。

---

## 第 26 页

> 原文：要点如下：  
> 1 `@staticmethod` 必须位于方法上面一行  
> 2 调用静态方法格式：`类名.静态方法名(参数列表)`  
> 3 静态方法中访问实例属性和实例方法会导致错误  
> 【操作】静态方法使用测试  
> 实时效果反馈  
> 1. 如下代码是测试类方法和静态方法，说法错误的是：

```python
@staticmethod
def 静态方法名([形参列表]):
    方法体
```

```python
class Student:
    company = "SXT"  # 类属性
    @staticmethod
    def add(a, b):  # 静态方法
        print("{0}+{1}={2}".format(a,b,(a+b)))
        return a+b
Student.add(20,30)
```

- **精讲**：静态方法其实也可以通过 `s1.add(20, 30)` 调用，但推荐用 `Student.add(20, 30)`，一眼看出它不依赖实例状态。**ROS 2 对照**：在 `patrol_core` 的运动学或距离计算类里，不依赖实例状态的纯数学转换（如角度归一化 `normalize_angle(theta)`）非常适合写成 `@staticmethod` 或模块级函数。

---

## 第 27 页

> 原文：A 通过类名可以直接调用类方法： `Student.printCompany()`  
> B 通过类名可以直接调用静态方法： `Student.add(20,30)`  
> C “静态方法”和在模块中定义普通函数没有区别，只不过“静态方法”放到了“类的名字空间里面”，需要通过“类调用”  
> D 定义类方法， cls 可以没有； cls 指的就是“类对象”本身  
> 答案 1=>D  
> `__del__` 方法 (析构函数 )和垃圾回收机制

```python
class Student:
    company = "SXT"     #类属性

    @classmethod
    def printCompany(cls):
        print(cls.company)

    @staticmethod
    def add(a, b):  # 静态方法
        print("{0}+{1}={2}".format(a,b,(a+b)))
        return a+b
```

- **精讲**：*注：此段 `Student` 代码在原 PDF 中排版在页脚/跨页对应第 26 页测验题。* 类方法必须接收 `cls` 参数（否则调用时 Python 自动传类对象会报 `TypeError`）。

---

## 第 28 页

> 原文：`__del__()` 称为“析构方法”，用于实现对象被销毁时所需的操作。比如：释放对象占用的资源，例如：打开的文件资源、网络连接等。  
> Python实现自动的垃圾回收，当对象没有被引用时（引用计数为0），由垃圾回收器调用 `__del__()` 。  
> 我们也可以通过 del语句 删除对象，从而保证调用 `__del__()` 。  
> 系统会自动提供 `__del__`方法 ，一般不需要自定义析构方法。  
> 运算结果：

```python
#析构函数
class Person:
    def __del__(self):
        print("销毁对象：{0}".format(self))
p1 = Person()
p2 = Person()
del p2
print("程序结束")
```

- **精讲**：**重要补充**：`del p2` 只是删除变量引用；只有当对象引用计数归零（或循环引用被 GC 回收）时才会触发 `__del__()`。所以释放文件、串口、ROS 2 节点资源**不要指望 `__del__`**，应使用 `with` 上下文管理器或 `try ... finally: node.destroy_node(); rclpy.shutdown()`！

---

## 第 29 页

> 原文：实时效果反馈  
> 1. 关于 python中 `__del__()` 析构函数，说法错误的是：  
> A `__del__()` 称为“析构方法”，用于实现对象被销毁时所需的操作  
> B Python自动垃圾回收，当对象没有被引用时，由垃圾回收器调用 `__del__()`  
> C 通过 del语句 删除对象，不会调用 `__del__()`  
> D 系统会自动提供 `__del__`方法 ，一般不需要自定义析构方法  
> 答案 1=>C  
> `__call__` 方法和可调用对象  
> 1 Python 中，凡是可以将 () 直接应用到自身并执行，都称为可调用对象。  
> 2 可调用对象包括自定义的函数、Python 内置函数、以及本节所讲的实例对象。  
> 3 定义了 `__call__()` 的对象，称为“可调用对象”，即该对象可以像函数一样被调用。  
> 4 该方法使得实例对象可以像调用普通函数那样，以“对象名()”的形式使用。

```text
销毁对象：<__main__.Person object at 0x02175610>
程序结束
销毁对象：<__main__.Person object at 0x021755D0>
```

- **精讲**：上方输出对应第 28 页代码：`del p2` 立即销毁 `p2`（先打印），程序结束时才销毁 `p1`（后打印）。`__call__` 则让一个对象可以“像函数一样加括号调用 `obj()`”，非常适合做带状态的回调器/滤波器。

---

## 第 30 页

> 原文：运行结果：  
> 实时效果反馈  
> 1. 关于 `__call__` 方法和可调用对象 ，说法错误的是：  
> A 可以将 () 直接应用到自身并执行，都称为可调用对象  
> B 自定义函数就是可调用对象，本质就是调用了 `__call__` 方法  
> C `__call__` 方法，使得实例对象可以像调用普通函数那样，以“对象名()”的形式使用

```python
def f1():
    print("f1")
f1()   #本质也是调用了__call__()方法
class Car:
    def __call__(self, age,money):
        print("__call__方法")
        print("车龄：{0},金额：{1}".format(age,money))
f2 = Car()
f2(3,200000)    #像调用函数那样调用，本质也是调用了__call__()
```

```text
f1
车龄：3,金额：200000
```

- **精讲**：`f2(3, 200000)` 等价于 `f2.__call__(3, 200000)`。注意原文运行结果里漏印了一行 `__call__方法`（实际运行代码还会输出 `__call__方法` 这一行，属于原教材截图/摘录疏漏）。可用内置函数 `callable(obj)` 判断对象是否可调用。

---

## 第 31 页

> 原文：D `__call__` 方法，使得实例对象可以像调用普通函数那样，以“类名()”的形式使用  
> 答案 1=>D  
> 方法没有重载  
> 如果我们在类体中定义了多个重名的方法，只有最后一个方法有效。  
> 建议：不要使用重名的方法！Python中方法没有重载。  
> 在其他一些语言(比如：Java)中，可以定义多个重名的方法，只要保证方法签名唯一即可。方法签名包含3个部分：方法名、参数数量、参数类型。  
> Python中，方法的的参数没有声明类型（调用时确定参数的类型），参数的数量也可以由可变参数控制。因此，Python中是没有方法的重载的。

```python
#Python中没有方法的重载。定义多个同名方法，只有最后一个有效
class Person:
```

- **精讲**：原页代码未完，延续至第 32 页。**对比 C++（ROS 2 `rclcpp`）**：C++ 可以写 `set_vel(double v)` 和 `set_vel(double v, double w)` 两个同名重载方法；Python 不行！同名方法后者直接覆盖前者。想实现类似效果，用**默认参数**（`def set_vel(self, v, w=0.0):`）或 `*args` / `**kwargs`。

---

## 第 32 页

> 原文：方法的动态性  
> Python是动态语言，我们可以动态的为类添加新的方法，或者动态的修改类的已有的方法

（接第 31 页代码：）
```python
    def say_hi(self):
        print("hello")
    def say_hi(self,name):
        print("{0},hello".format(name))
p1 = Person()
#p1.say_hi()       #不带参，报错：TypeError: say_hi() missing 1 required positional argument: 'name'
p1.say_hi("高淇")
```

```python
#测试方法的动态性
class Person:
    def work(self):
        print("努力上班！")
def play_game(self):
```

- **精讲**：`p1.say_hi()` 报错，因为第一个无参版本已被第二个覆盖。而“方法的动态性”演示的是：函数本身也是对象，可以在运行时把外部函数直接赋值给类属性（接第 33 页）。

---

## 第 33 页

> 原文：我们可以看到， Person 动态的新增了 play_game 方法，以及用 work2 替换了 work 方法  
> 实时效果反馈  
> 1. 关于 python的方法，说法错误的是：  
> A Python中方法没有重载  
> B 可以动态的为类添加新的方法  
> C 可以动态的修改类的已有的方法  
> D Python中方法也可以重载  
> 答案 1=>D

（接第 32 页代码：）
```python
    print("玩游戏")
def work2(s):
    print("好好工作，努力上班！")
Person.play = play_game
Person.work = work2
p = Person()
p.play()
p.work()
```

- **精讲**：虽然 Python 允许这样动态替换/挂载方法（测试中的 Monkey Patch 就利用了它），但在正式 ROS 2 工程代码里尽量避免随意篡改类方法，以免代码跳转困难、难以排查 bug。注意 `work2(s)` 把第一个参数叫 `s` 也能跑，再次印证参数名不是语法强制，但工程上仍应写成 `self`。

---

## 第 34 页

> 原文：私有属性和私有方法 (实现封装 )  
> Python对于类的成员没有严格的访问控制限制，这与其他面向对象语言有区别。关于私有属性和私有方法，有如下要点：  
> 1 通常我们约定，两个下划线开头的属性是私有的(private)。其他为公共的(public)。  
> 2 类内部可以访问私有属性(方法)  
> 3 类外部不能直接访问私有属性(方法)  
> 4 类外部可以通过 `_类名__私有属性(方法)名` 访问私有属性(方法)  
> ⚠ 【注】方法本质上也是属性！只不过是可以通过()执行而已。所以，此处讲的私有属性和公有属性，也同时讲解了私有方法和公有方法的用法。  
> 如下测试中，同时也包含了私有方法和公有方法的例子。  
> 【测试】私有属性和公有属性使用测试

```python
#测试私有属性、私有方法
class Employee:
    __company = "百战程序员" #私有.通过dir查到_Employee__company
    def __init__(self,name,age):
```

- **精讲**：这叫 Python 的**名称改写（Name Mangling）**：双下划线 `__xxx`（且末尾不是双下划线）在编译期会被悄悄改名为 `_类名__xxx`，目的主要是防止**子类意外覆盖父类内部成员**，并非绝对安全锁。

---

## 第 35 页

> 原文：执行结果：

（接第 34 页代码：）
```python
        self.name = name
        self.__age = age         #私有实例属性
    def say_company(self):
        print("我的公司是：",Employee.__company)          #类内部可以直接访问私有属性
        print(self.name,"的年龄是：",self.__age)
        self.__work()
    def __work(self): #私有实例方法，通过dir可查到_Employee__work
        print("工作！好好工作，好好赚钱，娶个媳妇！")
p1 = Employee("高淇",32)
print(p1.name)
print(dir(p1))
p1.say_company()
print(p1._Employee__age)      #通过这种方式可以直接访问到私有属性。通过dir可以查到属性：_Employee__age
#print(p1.__age)           #直接访问私有属性，报错
#p1.__sleep()             #直接访问私有方法，报错
```

- **精讲**：*细节抓虫*：倒数第 1 行注释 `#p1.__sleep()` 是原教材从旧示例 `Person` 改写为 `Employee` 时漏改的残留（本类里私有方法是 `__work`）。同样，第 36 页粘贴的输出结果也是旧版 `Person` 的运行输出！

---

## 第 36 页

> 原文：从打印的 Person 对象所有属性我们可以看出。私有属性 `__age` 在实际存储时是按照 `_Person__age` 这个属性来存储的。这也就是为什么我们不能直接使用 `__age` 而可以使用 `_Person__age` 的根本原因。  
> 实时效果反馈  
> 1. 关于 python中的私有属性和私有方法，说法错误的是：

```text
高淇
['_Person__age', '_Person__leg_num', '_Person__sleep', '__class__', '__delattr__', '__dict__', '__dir__', '__doc__', '__eq__', '__format__', '__ge__', '__getattribute__', '__gt__', '__hash__', '__init__', '__init_subclass__', '__le__', '__lt__', '__module__', '__ne__', '__new__', '__reduce__', '__reduce_ex__', '__repr__', '__setattr__', '__sizeof__', '__str__', '__subclasshook__', '__weakref__', 'name', 'say_age']
腿的数目： 2
高淇 的年龄是： 18
睡觉
18
```

- **精讲**：看到输出里的 `'_Person__age'` 就完全明白 Name Mangling 了！如第 35 页所提醒，原 PDF 这里把旧版 `Person` 的输出贴在了新版 `Employee` 示例后面，理解原理即可，自己运行 `Employee` 时会看到 `'_Employee__age'` 和 `'_Employee__work'`。

---

## 第 37 页

> 原文：A 通常约定，两个下划线开头的属性是私有的(private)。其他为公共的(public)  
> B `__company` 是私有属性  
> C `__work(self)` 是私有方法  
> D python中，私有属性和私有方法很严格，外部绝不可能访问  
> 答案 1=>D  
> `@property` 装饰器  
> `@property` 可以将一个方法的调用方式变成“属性调用”。  
> `@property` 主要用于帮助我们处理属性的读操作、写操作。对于某一个属性，我们可以直接通过： `emp1.salary = 30000` 如上的操作读操作、写操作。但是，这种做法不安全。比如，我需要限制薪水必须为 1- 10000 的数字。这时候，我们就需要通过使用装饰器 `@property` 来处理。

```python
class Employee:
    __company = "百战程序员" #私有.通过dir查到_Employee__company
    def __work(self): #私有实例方法，通过dir可查到_Employee__work
        print("工作！好好工作，好好赚钱，娶个媳妇！")
```

- **精讲**：上方 `Employee` 代码块是对应本页开头测验题 B/C 选项的片段。`@property` 解决的核心痛点是：**既想保持简洁的属性读写写法（`emp.salary`），又想在读写时加校验逻辑（防止赋值 `-200`）**。

---

## 第 38 页

> 原文：运行结果：

```python
#测试@property
class Employee:
    def __init__(self,name,salary):
        self.name = name
        self.__salary = salary
    @property               #相当于salary属性的getter方法
    def salary(self):
        print("月薪为{0},年薪为{1}".format(self.__salary,(12*self.__salary)))
        return self.__salary;
    @salary.setter
    def salary(self,salary):    #相当于salary属性的setter方法
        if(0<salary<1000000):
            self.__salary = salary
        else:
            print("薪水录入错误！只能在0-1000000之间")
emp1 = Employee("高淇",100)
print(emp1.salary)
emp1.salary = -200
```

- **精讲**：*三处小细节*：(1) `return self.__salary;` 末尾分号 `;` 在 Python 里多余（受 Java/C 习惯影响）；(2) 第 37 页正文说“1-10000”，本页代码写成了 `0<salary<1000000`；(3) 实际开发中，若只写 `@property` 不写 `@xxx.setter`，就得到了一个**只读属性**（非常适合 ROS 2 `rclpy` 里暴露节点只读状态，比如 `node.battery_percent`、`node.current_mode`）。

---

## 第 39 页

> 原文：属性和方法命名总结  
> 1 `_xxx` ：保护成员，不能用 `from module import *` 导入，只有类对象和子类对象能访问这些成员。（⚠ 讲完模块再看）  
> 2 `__xxx__` ：系统定义的特殊成员  
> 3 `__xxx` ： 类中的私有成员，只有类对象自己能访问，子类对象也不能访问。（但，在类外部可以通过 `对象名._类名__xxx` 这种特殊方式访问。Python不存在严格意义的私有成员）  
> ⚠ 再次强调，方法和属性都遵循上面的规则。  
> 类编码风格  
> 1 类名首字母大写，多个单词之间采用驼峰原则。  
> 2 实例名、模块名采用小写，多个单词之间采用下划线隔开  
> 3 每个类，应紧跟“文档字符串”，说明这个类的作用  
> 4 可以用空行组织代码，但不能滥用。在类中，使用一个空行隔开方法；模块中，使用两个空行隔开多个类  
> 实时效果反馈  
> 1. 关于属性和方法命名规则，说法错误的是：

```text
月薪为100,年薪为1200
100
月薪为100,年薪为1200
100
薪水录入错误！只能在0-1000000之间
```

- **精讲**：上方输出多重复了一遍前两行（原 PDF 摘录重复，实际运行第 38 页代码只打印一次）。在 ROS 2 Python 源码（`rclpy`）里，**单下划线 `_xxx`** 最常见（表示“内部实现细节，请勿外部直接依赖”），反而很少用双下划线 `__xxx`。记住 PEP 8 规范：类间空两行，方法间空一行。

---

## 第 40 页

> 原文：A 类名首字母大写，多个单词之间采用驼峰原则  
> B 实例名、模块名采用小写，多个单词之间采用下划线隔开  
> C `__xxx__` ：系统定义的特殊成员  
> D `__xxx` ： 类中的私有成员，只有类对象自己能访问，子类对象也不能访问。Python中，存在严格意义的私有成员，外部永远无法访问。  
> 答案 1=>D  
> 关于 None和判断的总结  
> None是什么？  
> 1 与C和JAVA不同，python中是没有 NULL 的，取而代之的是 None 。  
> 2 None 是一个特殊的常量，表示变量没有指向任何对象。  
> 3 在Python中， None 本身实际上也是对象，有自己的类型 NoneType 。  
> 4 你可以将 None 赋值给任何变量，但我们不能创建 NoneType 类型的对象

- **精讲**：`None` 是全局唯一的**单例对象**——无论你在多少地方写 `a = None`，它们指向的都是内存里同一个 `None`（见第 41 页的 `id`）。在 ROS 2 Python 节点中，常把未就绪的回调结果或句柄初始化为 `None`（例如 `self._latest_scan = None`），收到消息后再判断 `if self._latest_scan is None: return`。

---

## 第 41 页

> 原文：执行结果：  
> ⚠ None不是False，None不是0，None不是空字符串。None和任何其他的数据类型比较永远返回False。  
> None和其他类型的比较  
> None和其他任何类型比较都会返回False  
> 空列表、空字符串、0之间的比较

```python
obj = None
obj2 = None
print(type(None))
print(id(None))
print(id(obj))
print(id(obj2))
```

```text
<class 'NoneType'>
140717958924280
140717958924280
140717958924280
```

```python
a = None
if a is None and a==None:
    print("a是None")             #会执行
if a==False or a==0:
    print("None不等于False")       #不会被打印
```

- **精讲**：**PEP 8 最佳实践**：判断是否为 `None`，一律用 **`is None` / `is not None`**，不要用 `== None`（因为某些自定义类如 NumPy 数组或重载了 `__eq__` 的对象会让 `== None` 行为意外或报错！）。另外“None 不等于 0”在机器人控制里很关键：`velocity = 0.0` 是“停车指令”，`velocity = None` 是“没有收到指令”，绝不能混用 `if not velocity:`！

---

## 第 42 页

> 原文：1 if语句判断时,空列表[]、空字典{}、空元组()、0等一系列代表空和无的对象会被转换成False  
> 2 == 和 is 判断时，空列表、空字符串不会自动转成 False  
> 实时效果反馈  
> 1. Python中 None的说法，错误的是：  
> A None是一个特殊的常量，表示变量没有指向任何对象  
> B None本身不是对象，有自己的类型NoneType  
> C 可以将None赋值给任何变量  
> D None和其他任何类型比较都会返回False  
> 答案 1=>B

```python
a=[];b=();c={};d="";e=0;f=None
if (not a) and (not b) and (not c) and (not d) and (not e) and (not f):
    print("if判断时，空列表[]、空字符串、0、None等代表空和无的对象会被转换成False")
```

```python
a=[];b=();c={};d="";e=0;
if (a==False or d==False):
    print("==时，空列表、空字符串不是False！")   #不会执行
if(e==False):
    print("==时，0会转成False")
```

- **精讲**：为什么 `0 == False` 为 `True`？因为在 Python 中 `bool` 是 `int` 的子类，`False` 本质等于 `0`、`True` 等于 `1`；但 `[]`、`""`、`None` 都不是 `bool`/`int`，所以 `== False` 为 `False`。

---

## 第 43 页

> 原文：实操作业  
> 1 如下代码，使用图文分析整个内存过程：  
> 2 设计一个名为MyRectangle的矩形类来表示矩形。这个类包含：  
> (1) 左上角顶点的坐标：x，y

```python
class Student:
    company = "尚学堂"     #类属性
    count = 0           #类属性

    def __init__(self,name,score):
        self.name = name         #实例属性
        self.score = score
        Student.count = Student.count+1
    def say_score(self):           #实例方法
        print("我的公司是：",Student.company)
        print(self.name,'的分数是：',self.score)
s1 = Student('高淇',80)       #s1是实例对象，自动调用__init__()方法
s1.say_score()
print('一共创建{0}个Student对象'.format(Student.count))
```

- **精讲**：作业 1 练习画出“模块全局命名空间 → `Student` 类对象（含 `company`/`count`/`__init__`/`say_score`） → `s1` 实例对象（含 `name`/`score` 及指向 `Student` 的类型指针）”。作业 2 延续至第 44 页。

---

## 第 44 页

> 原文：(2) 宽度和高度：width、height  
> (3) 构造方法：传入x，y，width，height。如果（x，y）不传则默认是0，如果width 和height不传，则默认是100.  
> (4) 定义一个getArea() 计算面积的方法  
> (5) 定义一个getPerimeter()，计算周长的方法  
> (6) 定义一个draw()方法，使用海龟绘图绘制出这个矩形

- **精讲**：`MyRectangle` 作业核心骨架提示：
  `def __init__(self, x=0, y=0, width=100, height=100):`（使用默认参数替代“方法重载”），`getArea` 返回 `self.width * self.height`，`getPerimeter` 返回 `2 * (self.width + self.height)`。若在 ROS 2 环境中练习，可将其改写为计算视觉检测框 `bbox` 面积与中心点的几何辅助类（参考 `VisionDetection.msg` 的 `bbox_x/y/w/h`）。

---

## 本篇速查表

| 主题 | 核心写法 / 规则 | 避坑提醒 / ROS 2 对照 |
| --- | --- | --- |
| 类定义 | `class PascalName:` | 类名大驼峰；类定义执行时即生成类对象 |
| 初始化 vs 创建 | `__init__(self, ...)` / `__new__(cls, ...)` | `__init__` 负责初始化属性且无返回值；ROS 2 节点里先调 `super().__init__('node_name')` |
| 实例/类/静态方法 | `self` / `@classmethod (cls)` / `@staticmethod` | 类属性修改用 `类名.attr`；避免 `self.attr += 1` 遮蔽类属性 |
| 封装与命名 | `_xxx` 保护、`__xxx` 私有（Name Mangling）、`__xxx__` 特殊 | Python 无绝对私有；`rclpy` 中优先用 `_xxx` 与 `@property` 做只读状态 |
| 重载与动态性 | 不支持方法重载（后者覆盖前者） | 用默认参数或 `*args/**kwargs` 代替 C++/Java 重载 |
| 特殊方法 | `__del__`、`__call__` | 资源释放别依赖 `__del__`，用 `with` / `try...finally` |
| `None` 与真假值 | `if x is None:` / `if x is not None:` | `0.0`（停车）≠ `None`（无指令）；判断 `None` 别用 `==` |

- **关联跳转**：[返回总索引](../00_PDF逐句精读总索引.md) ｜ 下一篇：[Python 08｜面向对象进阶](./python_08_面向对象进阶_精读.md)
