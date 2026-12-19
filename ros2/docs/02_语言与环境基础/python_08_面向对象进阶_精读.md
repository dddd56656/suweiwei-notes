# Python 08｜面向对象进阶（逐页逐句精读）

> 源文件：`2 ROS2语言基础/python/文档/08_面向对象进阶.pdf`（共 38 页，提取文本 17,510 字符）  
> 提取源：[08_面向对象进阶.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/08_面向对象进阶.txt)  
> 说明：本文严格按 PDF 页码 `## 第 1 页` ~ `## 第 38 页` 逐页对照。注：原 PDF 38 页均含图片（多为排版插图、类层次图或运行截图），纯文本提取不包含图中图形内容，涉及图示处已如实标注。

---

## 第 1 页

> 原文：面向对象三大特征介绍  
> Python是面向对象的语言，支持面向对象编程的三大特性：继承、封装（隐藏）、多态。  
> 封装（隐藏）：隐藏对象的属性和实现细节，只对外提供必要的方法。相当于将“细节封装起来”，只对外暴露“相关调用方法”。通过前面学习的“私有属性、私有方法”的方式，实现“封装”。Python追求简洁的语法，没有严格的语法级别的“访问控制符”，更多的是依靠程序员自觉实现。  
> 继承：继承可以让子类具有父类的特性，提高了代码的重用性。从设计上是一种增量进化，原有父类设计不变的情况下，可以增加新的功能，或者改进已有的算法。

- **精讲**：OOP 三大特征：**封装**（藏细节、露接口）、**继承**（复用与扩展）、**多态**（统一接口、不同实现）。
- **ROS 2 对照**：编写 `rclpy` 节点时，三大特征天天在用——继承 `Node` 获得通信/时钟/日志能力，把内部缓存 `_latest_scan` 封装在类里，通过统一的回调/服务接口暴露行为。

---

## 第 2 页

> 原文：多态：多态是指同一个方法调用由于对象不同会产生不同的行为。生活中这样的例子比比皆是：同样是休息方法，人不同休息方法不同。张三休息是睡觉，李四休息是玩游戏，程序员休息是“敲几行代码”。  
> 实时效果反馈  
> 1. 如下哪一个不是 python中面向对象三大特征：  
> A 继承  
> B 封装  
> C 多态  
> D 方法调用  
> 答案 1=>D  
> 继承  
> 子类扩展父类

- **精讲**：Python 更推崇“鸭子类型（Duck Typing）”式多态：只要对象有 `.step()` 或 `.detect()` 方法，调用方不关心它具体是谁。

---

## 第 3 页

> 原文：继承是面向对象编程的三大特征之一。继承让我们更加容易实现类的扩展。实现代码的重用，不用再重新发明轮子(don’t reinvent wheels)。  
> 如果一个新类继承自一个设计好的类，就直接具备了已有类的特征，就大大降低了工作难度。已有的类，我们称为“父类或者基类”，新的类，我们称为“子类或者派生类”。  
> 语法格式  
> Python支持多重继承，一个子类可以继承多个父类。继承的语法格式如下：

- **精讲**：“不要重复造轮子（Don't reinvent the wheel）”。*注：本页底部原 PDF 有配图/语法框，具体语法文本提取到了第 4 页顶部。*

---

## 第 4 页

> 原文：如果在类定义中没有指定父类，则默认父类是 `object` 类。也就是说，`object` 是所有类的父类，里面定义了一些所有类共有的默认实现，比如：`__new__()`  
> 关于构造函数：  
> 1 子类不重写 `__init__`，实例化子类时，会自动调用父类定义的 `__init__`。  
> 2 子类重写了 `__init__` 时，实例化子类，就不会调用父类已经定义的 `__init__`  
> 3 如果重写了 `__init__` 时，要使用父类的构造方法，可以使用 `super` 关键字，也可以使用如下格式调用：`父类名.__init__(self, 参数列表)`

```python
class 子类类名(父类1[, 父类2, ...]):
    类体
```

```python
class Person:
    def __init__(self,name,age):
        print("Person的构造方法")
        self.name = name
        self.age = age
    def say_age(self):
        print(self.name,"的年龄是：",self.age)
class Student(Person):
    def __init__(self,name,age,score):
        # 子类并不会自动调用父类的__init__()，我们必须显式的调用它。
        # Person.__init__(self, name, age)
        # super(Student,self).__init__(name,age)
```

- **精讲**：**ROS 2 必背红线！** 在 `rclpy` 中写：
  ```python
  class PatrolNode(Node):
      def __init__(self):
          super().__init__('patrol_node')  # 必须显式调用！
  ```
  因为我们重写了 `__init__`，Python **不会**自动调用父类 `Node.__init__`。忘了写 `super().__init__(...)`，节点根本没有注册到 DDS 上，调 `self.create_publisher()` 会直接崩溃！另外 Python 3 中推荐简写 `super().__init__(...)`，而非 Python 2 风格的 `super(Student, self).__init__(...)`。

---

## 第 5 页

> 原文：运行结果：  
> 实时效果反馈  
> 1. 如下代码，说法错误的是：

（接第 4 页代码：）
```python
        print("Student的构造方法")
        # self.name = name
        # self.age = age
        self.score = score
s1 = Student("张三",15,85)
#s1.say_age()
print(dir(s1))
```

```text
张三 的年龄是： 15
['_Person__age', '__class__', '__delattr__', '__dict__', '__dir__', '__doc__', '__eq__', '__format__', '__ge__', '__getattribute__', '__gt__', '__hash__', '__init__', '__init_subclass__', '__le__', '__lt__', '__module__', '__ne__', '__new__', '__reduce__', '__reduce_ex__', '__repr__', '__setattr__', '__sizeof__', '__str__', '__subclasshook__', '__weakref__', 'name', 'say_age', 'score']
```

（测验题开头：）
```python
class Person:
    def __init__(self,name,age):
```

- **精讲**：*抓虫提醒*：第 4–5 页代码把 `super(...)` 和 `s1.say_age()` 都注释掉了，`Person.__init__` 里写的也是公有属性 `self.age`，但本页粘贴的运行结果却打印了 `张三 的年龄是： 15` 且 `dir(s1)` 含 `'_Person__age'`——这是原 PDF 保留了早期版本代码的截图输出！自己运行第 4–5 页代码时，取消 `super(Student, self).__init__(name, age)` 的注释即可看到正常效果。

---

## 第 6 页

> 原文：A Person 的父类是 object 类  
> B Person 类没有父类  
> C Student 类的父类是 Person 类，拥有 name 、 age 、 score 属性  
> D Student 类的父类是 Person 类，拥有 say_age 方法  
> 答案 1=>B  
> 类成员的继承和重写  
> 1 成员继承：子类继承了父类除构造方法之外的所有成员。⚠ (私有属性、私有方法也被继承)  
> 2 方法重写：子类可以重新定义父类中的方法，这样就会覆盖父类的方法，也称为“重写”  
> 【操作】继承和重写的案例

（接第 5 页测验代码：）
```python
        self.name = name
        self.age = age
    def say_age(self):
        print(self.name,"的年龄是：",self.age)
class Student(Person):
    def __init__(self,name,age,score):
        self.score = score
        Person.__init__(self,name,age)
```

- **精讲**：注意“私有属性也被继承”，只是父类里的 `__age` 被改写成了 `_Person__age`，子类不能直接写 `self.__age` 访问（因为子类里会找 `_Student__age`）。

---

## 第 7 页

> 原文：执行结果：

```python
class Person:
    def __init__(self,name,age):
        self.name = name
        self.age = age
    def say_age(self):
        print(self.name,"的年龄是：",self.age)
    def say_name(self):
        print("我是",self.name)
class Student(Person):
    def __init__(self,name,age,score):
        Person.__init__(self,name,age)
        self.score = score
    def say_score(self):
        print(self.name,"的分数是：",self.score)
    def say_name(self):     #重写父类的方法
        print("报告老师，我是",self.name)
s1 = Student("张三",15,85)
s1.say_score()
s1.say_name()
s1.say_age()
```

- **精讲**：子类 `Student` 重写（override）了 `say_name()`，调用 `s1.say_name()` 时执行子类版本；没有重写的 `say_age()` 则沿继承链找到父类 `Person` 的版本。输出见第 8 页。

---

## 第 8 页

> 原文：查看类的继承层次结构  
> 通过类的方法 `mro()` 或者类的属性 `__mro__` 可以输出这个类的继承层次结构。  
> 【操作】 查看类的继承层次结构  
> 执行结果：  
> 实时效果反馈

（第 7 页运行结果：）
```text
张三 的分数是： 85
报告老师，我是 张三
张三 的年龄是： 15
```

```python
class A:pass
class B(A):pass
class C(B):pass
print(C.mro())
```

```text
[<class '__main__.C'>, <class '__main__.B'>, <class '__main__.A'>, <class 'object'>]
```

- **精讲**：`mro()` 返回列表（Method Resolution Order），`__mro__` 返回元组。任何 Python 类的查找终点永远是 `<class 'object'>`。

---

## 第 9 页

> 原文：1. 关于 Python中类的继承，说法错误的是：  
> A 子类继承了父类除构造方法之外的所有成员  
> B 子类可以重新定义父类中的方法，这样就会覆盖父类的方法，也称为“重写”  
> C 通过类的方法 `mro()` 或者类的属性 `__mro__` 可以输出这个类的继承层次结构  
> D 子类继承了父类的所有成员(包含构造方法)  
> 答案 1=>D  
> object根类  
> `object` 类是所有类的父类，因此所有的类都有 `object` 类的属性和方法。我们显然有必要深入研究一下 `object` 类的结构。对于我们继续深入学习Python很有好处。

- **精讲**：严格来说，构造方法 `__init__` 也是普通方法，子类如果**不重写**它，其实也会沿 MRO 继承并调用父类的 `__init__`；但一旦重写了 `__init__`，父类版本就会被覆盖（需要手动 `super().__init__()`）。题干按教材口吻把 D 当作错误项记住即可。

---

## 第 10 页

> 原文：`dir()` 查看对象属性  
> 为了深入学习对象，先学习内置函数 `dir()` ，他可以让我们方便的看到指定对象所有的属性  
> 【测试】查看对象所有属性以及和 object 进行比对  
> 运行结果：

```python
class Person:
    def __init__(self,name,age):
        self.name = name
        self.age = age
    def say_age(self):
        print(self.name,"的年龄是：",self.age)
obj = object()
print(dir(obj))
s2 = Person("高淇",18)
print(dir(s2))
```

- **精讲**：比对 `dir(object())` 与 `dir(s2)` 可以清楚看到自定义类从 `object` 继承了哪些“自带能力”。运行输出在第 11 页。

---

## 第 11 页

> 原文：从上面我们可以发现这样几个要点：  
> 1 Person 对象增加了六个属性：`__dict__` `__module__` `__weakref__` `age` `name` `say_age`  
> 2 object 的所有属性， Person 类作为 object 的子类，显然包含了所有的属性  
> 3 我们打印 age 、 name 、 say_age ，发现 say_age 虽然是方法，实际上也是属性。只不过，这个属性的类型是 method 而已。  
> ⚠ 关于object这些属性的详细学习，会后面学习中逐个涉及。在此，没必要展开。

```text
['__class__', '__delattr__', '__dir__', '__doc__', '__eq__', '__format__', '__ge__', '__getattribute__', '__gt__', '__hash__', '__init__', '__init_subclass__', '__le__', '__lt__', '__ne__', '__new__', '__reduce__', '__reduce_ex__', '__repr__', '__setattr__', '__sizeof__', '__str__', '__subclasshook__']
['__class__', '__delattr__', '__dict__', '__dir__', '__doc__', '__eq__', '__format__', '__ge__', '__getattribute__', '__gt__', '__hash__', '__init__', '__init_subclass__', '__le__', '__lt__', '__module__', '__ne__', '__new__', '__reduce__', '__reduce_ex__', '__repr__', '__setattr__', '__sizeof__', '__str__', '__subclasshook__', '__weakref__', 'age', 'name', 'say_age']
age <class 'int'>
name <class 'str'>
say_age <class 'method'>
```

- **精讲**：`say_age` 的类型是 `<class 'method'>`（绑定了实例 `s2` 的函数对象）。在 ROS 2 Python 调试中，若不确定一条消息（如 `sensor_msgs.msg.LaserScan`）有哪些字段，直接在终端 `python3` 里 `dir(scan_msg)` 是最快的离线查阅办法。

---

## 第 12 页

> 原文：实时效果反馈  
> 1. 如下关于 object类，说法错误的是：  
> A object 类是所有类的父类。  
> B 内置函数 `dir()` 可以方便的查看指定对象所有的属性  
> C object 类，也可以是大写的 Object 类  
> D 所有的类都有 object 类的属性和方法  
> 答案 1=>C  
> 重写 `__str__()` 方法  
> 1 `object` 有一个 `__str__()` 方法，用于返回一个对于“对象的描述”。内置函数 `str(对象)` ,调用的就是 `__str__()`  
> 2 `__str__()` 经常用于 `print()` 方法，帮助我们查看对象的信息。`__str__()` 可以重写

- **精讲**：Python 严格区分大小写，根类必须是全小写 `object`（Java 里才是大写 `Object`）。重写 `__str__()` 能让 `print(obj)` 或 ROS 2 日志 `self.get_logger().info(f"{robot_pose}")` 输出人类可读的信息，而不是 `<Pose object at 0x7f...>`。

---

## 第 13 页

> 原文：多重继承  
> Python支持多重继承，一个子类可以有多个“直接父类”。这样，就具备了“多个父类”的特点。但是由于，这样会被“类的整体层次”搞的异常复杂，尽量避免使用。

```python
class Person:
    def __init__(self,name,age):
        self.name = name
        self.__age = age
    def __str__(self):
        '''将对象转化成一个字符串，一般用于print方法'''
        print("重写__str__方法")
        return "名字是：{0},年龄是{1}".format(self.name,self.__age)
p = Person("高淇",18)
print(p)
s = str(p)
```

- **精讲**：注意 `__str__()` **必须返回一个 `str`**，通常里面只做字符串格式化，不要像示例教学那样在 `__str__` 里混入 `print()` 副作用。若需在容器/调试器里也好看，可顺带实现 `__repr__()`。

---

## 第 14 页

> 原文：类结构为：  
> 实时效果反馈

```python
class A:
    def aa(self):
        print("aa")
class B:
    def bb(self):
        print("bb")
class C(B,A):
    def cc(self):
        print("cc")
c = C()
c.cc()
c.bb()
c.aa()
```

- **精讲**：*注：原 PDF “类结构为：”下方有继承关系图（纯文本未提取）。* `class C(B, A):` 表示 `C` 同时继承 `B` 和 `A`，父类先后顺序会影响第 15–16 页讲到的 MRO！

---

## 第 15 页

> 原文：1. 如下关于 python中多重继承，说法错误的是：  
> A Python支持多重继承，一个子类可以有多个“直接父类”。  
> B 多重继承可能会让“类的整体层次”搞的异常复杂，尽量不要滥用  
> C `class C(B,A)` 表示： C 的父类是 A 和 B  
> D Python不支持多重继承  
> 答案 1=>D  
> MRO方法解析顺序  
> Python支持多继承，如果父类中有相同名字的方法，在子类没有指定父类名时，解释器将“从左向右”按顺序搜索。  
> MRO（Method Resolution Order）：方法解析顺序。我们可以通过 `mro()` 方法获得“类的层次结构”，方法解析顺序也是按照这个“类的层次结构”寻找的。

```python
class A:
    def aa(self):
        print("aa")
    def say(self):
        print("say AAA!")
class B:
    def bb(self):
```

- **精讲**：代码延续至第 16 页。底层算法是 **C3 线性化（C3 Linearization）**，简单场景记“从左向右、子类优先”即可；复杂菱形继承时永远直接跑 `print(Cls.mro())` 验证，不要凭感觉猜。

---

## 第 16 页

> 原文：执行结果：  
> `super()` 获得父类定义  
> 在子类中，如果想要获得父类的方法时，我们可以通过 `super()` 来做。`super()` 代表父类的定义，不是父类对象。  
> ❤ 想调用父类的构造方法：`super(子类名称,self).__init__(参数列表)`

```text
[<class '__main__.C'>, <class '__main__.B'>, <class '__main__.A'>, <class 'object'>]
say BBB!
```
（*注：原 PDF 提取文本丢失了 `main` 两侧下划线，真实 Python 输出为 `<class '__main__.C'>` 等。*）

（接第 15 页代码：）
```python
        print("bb")
    def say(self):
        print("say BBB!")
class C(B,A):
    def cc(self):
        print("cc")
c = C()
print(C.mro())          #打印类的层次结构
c.say()                 #解释器寻找方法是“从左到右”的方式寻找，此时会执行B类中的say()
```

（`super()` 示例开头：）
```python
class A:
    def __init__(self):
```

- **精讲**：`super()` 返回的是一个代理对象，沿当前类的 MRO 找**下一个类**的方法定义——在多继承协作初始化中非常关键（它能避免菱形继承中顶层父类 `__init__` 被重复调用两次！）。

---

## 第 17 页

> 原文：运行结果：  
> 实时效果反馈  
> 1. 如下关于 super()，说法错误的是：  
> A `super()` 代表父类的定义，不是父类对象。

（接第 16 页代码：）
```python
        print("A的构造方法")
    def say(self):
        print("A: ",self)
        print("say AAA")
class B(A):
    def __init__(self):
        super(B,self).__init__() #调用父类的构造方法
        print("B的构造方法")
    def say(self):
        #A.say(self)    调用父类的say方法
        super().say()   #通过super()调用父类的方法
        print("say BBB")
b = B()
b.say()
```

```text
A:  <__main__.B object at 0x007A5690>
say AAA
say BBB
```

- **精讲**：看输出第一行：`A: <__main__.B object ...>`！说明调用 `super().say()` 时，传入的 `self` 依然是**当前 `B` 实例**，并不是新建了一个 `A` 对象。同时注意输出结果漏贴了构造方法打印的两行（实际运行会先输出 `A的构造方法` 和 `B的构造方法`）。

---

## 第 18 页

> 原文：B 子类中，如果想要获得父类的方法时，我们可以通过 `super()` 来做  
> C `super()` 代表父类的对象  
> D 用 `super()` 而不是 `super` 代表父类的定义  
> 答案 1=>C  
> 多态  
> 多态（polymorphism）是指同一个方法调用由于对象不同可能会产生不同的行为。比如：现实生活中，同一个方法，具体实现会完全不同。比如：同样是调用人“吃饭”的方法，中国人用筷子吃饭，英国人用刀叉吃饭，印度人用手吃饭。  
> 关于多态要注意以下2点：  
> 1 多态是方法的多态，属性没有多态。  
> 2 多态的存在有2个必要条件：继承、方法重写

```python
#多态
class Animal:
    def shout(self):
```

- **精讲**：补充：在严格静态类型语言（Java/C++）里多态通常依赖“继承 + 重写”；Python 里因为动态类型，即使两个类没有共同父类，只要都实现了 `.shout()` 也能实现多态（鸭子类型）。代码接第 19 页。

---

## 第 19 页

> 原文：实时效果反馈  
> 1. 如下关于多态，说法错误的是：  
> A 多态是指同一个方法调用由于对象不同可能会产生不同的行为  
> B 多态是方法的多态  
> C 多态的存在有2个必要条件：继承、方法重写  
> D 多态是属性的多态  
> 答案 1=>D

（接第 18 页代码：）
```python
        print("动物叫了一声")
class Dog(Animal):
    def shout(self):
        print("小狗，汪汪汪")
class Cat(Animal):
    def shout(self):
        print("小猫，喵喵喵")
def animalShout(a):
    a.shout()   #传入的对象不同，shout方法对应的实际行为也不同。
animalShout(Dog())
animalShout(Cat())
```

- **精讲**：**ROS 2 实战类比**：`patrol_bot` 的 `hardware_adapter_node` 理念正是多态——无论底层接的是 `MockHardwareAdapter`（仿真假底盘）还是 `OriginBotHardwareAdapter`（真实 STM32 底盘），上层巡检逻辑只统一调 `.set_actuator(buzzer, led)`。

---

## 第 20 页

> 原文：特殊方法和运算符重载  
> Python的运算符实际上是通过调用对象的特殊方法实现的。  
> 常见的特殊方法统计如下：  
> | 方法 | 说明 | 例子 |
> | --- | --- | --- |
> | `__init__` | 构造方法 | 对象创建和初始化：`p = Person()` |
> | `__del__` | 析构方法 | 对象回收 |
> | `__repr__`, `__str__` | 打印，转换 | `print(a)` |
> | `__call__` | 函数调用 | `a()` |
> | `__getattr__` | 点号运算 | `a.xxx` |
> | `__setattr__` | 属性赋值 | `a.xxx = value` |
> | `__getitem__` | 索引运算 | `a[key]` |
> | `__setitem__` | 索引赋值 | `a[key]=value` |
> | `__len__` | 长度 | `len(a)` |

```python
a = 20
b = 30
c = a+b
d = a.__add__(b)
print("c=",c)
print("d=",d)
```

```text
c= 50
d= 50
```

- **精讲**：这些双下划线方法常被称为 **dunder methods（magic methods，魔法方法）**。记住 `__getattr__` 仅在正常属性找不到时才触发；`__len__` 定义后就能 `len(obj)`。

---

## 第 21 页

> 原文：每个运算符实际上都对应了相应的方法，统计如下：  
> | 运算符 | 特殊方法 | 说明 |
> | --- | --- | --- |
> | `+` / `-` | `__add__` / `__sub__` | 加法 / 减法 |
> | `<` `<=` `==` | `__lt__` `__le__` `__eq__` | 比较运算符 |
> | `>` `>=` `!=` | `__gt__` `__ge__` `__ne__` | 比较运算符 |
> | `|` `^` `&` | `__or__` `__xor__` `__and__` | 或、异或、与 |
> | `<<` `>>` | `__lshift__` `__rshift__` | 左移、右移 |
> | `*` `/` `%` `//` | `__mul__` `__truediv__` `__mod__` `__floordiv__` | 乘、浮点除、模运算（取余）、整数除 |
> | `**` | `__pow__` | 指数运算 |
> 我们可以重写上面的特殊方法，即实现了“运算符的重载”。

```python
#测试运算符的重载
class Person:
    def __init__(self,name):
        self.name = name
    def __add__(self, other):
        if isinstance(other,Person):
            return "{0}--{1}".format(self.name,other.name)
        else:
            return "不是同类对象，不能相加"
    def __mul__(self, other):
        if isinstance(other,int):
            return self.name*other
        else:
            return "不是同类对象，不能相乘"
```

- **精讲**：在 NumPy（OpenCV 图像矩阵）与 ROS 2 位姿/向量数学库中，矩阵加减乘就是靠运算符重载实现的。工程上类型不匹配时通常返回 `NotImplemented` 或抛 `TypeError`，而不是返回一句提示字符串。代码接第 22 页。

---

## 第 22 页

> 原文：运算结果：  
> 实时效果反馈  
> 1. 关于运算符和运算符的重载，说法错误的是：  
> A Python的运算符实际上是通过调用对象的特殊方法实现的  
> B 运算符 + 对应的特殊方法是： `__add__()`  
> C `__init__` 是构造方法，用于对象初始化  
> D `__del__` 是析构方法，用于对象初始化  
> 答案 1=>D  
> 特殊属性  
> Python对象中包含了很多双下划线开始和结束的属性，这些是特殊属性，有特殊用法。这里我们列出常见的特殊属性：

（接第 21 页代码及输出：）
```python
p1 = Person("高淇")
p2 = Person("高希希")
x = p1 + p2
print(x)
print(p1*3)
```

```text
高淇--高希希
高淇高淇高淇
```

- **精讲**：`__del__` 用于对象销毁回收，不是初始化（D 错）。特殊属性清单见第 23 页。

---

## 第 23 页

> 原文：| 特殊属性 | 含义 |
> | --- | --- |
> | `obj.__dict__` | 对象的属性字典 |
> | `obj.__class__` | 对象所属的类 |
> | `class.__bases__` | 表示类的父类(多继承时，多个父类放到一个元组中) |
> | `class.__base__` | 类的父类 |
> | `class.__mro__` | 类层次结构 |
> | `class.__subclasses__()` | 子类列表 |  
> 运行结果：

```python
#测试特殊属性
class A:
    pass
class B:
    pass
class C(B,A):
    def __init__(self,nn):
        self.nn = nn
    def cc(self):
        print("cc")
c = C(3)
print(c.__dict__)
print(c.__class__)
print(C.__bases__)
print(C.mro())
print(A.__subclasses__())
```

- **精讲**：原表格中 `__base __` 与 `__mro __` 多了空格，实际写法是紧贴的双下划线 **`__base__`** 与 **`__mro__`**。运行结果见第 24 页。

---

## 第 24 页

> 原文：实时效果反馈  
> 1. Python对象中有很多双下划线开始和结束的特殊属性，说法错误的是：  
> A `obj.__dict__` 是对象的属性字典  
> B `obj.__class__` 表示对象所属的类的层次结构  
> C `class.__bases__` 表示类的父类(多继承时，多个父类放到一个元组中)  
> D `class.__mro__` 表示类的层次结构  
> 答案 1=>B

```text
['__class__', '__delattr__', '__dict__', '__dir__', '__doc__', '__eq__', '__format__', '__ge__', '__getattribute__', '__gt__', '__hash__', '__init__', '__init_subclass__', '__le__', '__lt__', '__module__', '__ne__', '__new__', '__reduce__', '__reduce_ex__', '__repr__', '__setattr__', '__sizeof__', '__str__', '__subclasshook__', '__weakref__', 'cc', 'nn']
{'nn': 3}
<class '__main__.C'>
(<class '__main__.B'>, <class '__main__.A'>)
[<class '__main__.C'>, <class '__main__.B'>, <class '__main__.A'>, <class 'object'>]
[<class '__main__.C'>]
```

- **精讲**：`obj.__class__` 只返回对象所属的**类**（如 `<class '__main__.C'>`），查看继承层次结构才是 `__mro__` / `mro()`。注意输出第一行 `dir(c)` 在第 23 页代码里未写出 `print(dir(c))`，属于教材摘录遗留。

---

## 第 25 页

> 原文：对象的浅拷贝和深拷贝  
> 浅拷贝：Python拷贝一般都是浅拷贝。浅拷贝：拷贝时，拷贝源对象，但对象包含的子对象内容不拷贝。  
> 深拷贝：使用 `copy` 模块的 `deepcopy` 函数，递归拷贝对象中包含的子对象。深拷贝：拷贝时，拷贝源对象，也递归拷贝对象中包含的子对象

```python
#测试对象的引用赋值、浅拷贝、深拷贝
import copy
class MobilePhone:
    def __init__(self,cpu):
        self.cpu = cpu
class CPU:
    pass
```

- **精讲**：区别三兄弟：
  - **赋值 `b = a`**：连外壳都不拷，只多贴一个标签（完全同一个对象）；
  - **浅拷贝 `copy.copy(a)`**：复制外壳，里面的子对象仍共用（改子对象双方都变！）；
  - **深拷贝 `copy.deepcopy(a)`**：外壳和里面嵌套的子对象全部递归复制一份（彻底独立）。

---

## 第 26 页

> 原文：运算结果：

（接第 25 页代码：）
```python
c = CPU()
m = MobilePhone(c)
print("----浅拷贝-------")
m2 = copy.copy(m)   #m2是新拷贝的另一个手机对象
print("m：",id(m))
print("m2：",id(m2))
print("m的cpu：",id(m.cpu))
print("m2的cpu：",id(m2.cpu))   #m2和m拥有了一样的cpu对象
print("----深拷贝--------")
m3 = copy.deepcopy(m)
print("m：",id(m))
print("m3：",id(m3))
print("m的cpu：",id(m.cpu))
print("m3的cpu：",id(m3.cpu))   #m3和m拥有不一样的cpu对象
```

```text
----浅拷贝-------
m： 1879267229360
m2： 1879267228592
m的cpu： 1879267229648
m2的cpu： 1879267229648
----深拷贝--------
m： 1879267229360
m3： 1879267222256
m的cpu： 1879267229648
m3的cpu： 1879267221968
```

- **精讲**：看 `id` 一目了然：`m2` 与 `m` 不同，但 `m2.cpu` 与 `m.cpu` 完全同址；`m3` 与 `m3.cpu` 全是新地址。**ROS 2 坑点**：修改航点列表或配置字典（嵌套 list/dict）时，若不想污染全局默认配置，务必用 `copy.deepcopy()`；处理 OpenCV 图像则用 `img.copy()`。

---

## 第 27 页

> 原文：实时效果反馈  
> 1. 关于浅拷贝和深拷贝，说法错误的是：  
> A Python拷贝一般都是浅拷贝。  
> B 深拷贝：拷贝时，拷贝源对象，也递归拷贝对象中包含的子对象。  
> C 深拷贝：拷贝时，拷贝源对象，也拷贝一次子对象  
> D 浅拷贝：拷贝时，拷贝源对象，但对象包含的子对象内容不拷贝。  
> 答案 1=>C  
> 组合  
> 结婚就是组合。两人组合后，可以复用对方的属性和方法！

- **精讲**：C 错在“也拷贝一次子对象”——深拷贝是**递归**拷贝所有层级的子对象，不只一层！

---

## 第 28 页

> 原文：除了继承，“组合”也能实现代码的复用！“组合”核心是“将父类对象作为子类的属性”。  
> 1 `is-a` 关系，我们可以使用“继承”。从而实现子类拥有的父类的方法和属性。`is-a` 关系指的是类似这样的关系：狗是动物，dog is animal。狗类就应该继承动物类。  
> 2 `has-a` 关系，我们可以使用“组合”，也能实现一个类拥有另一个类的方法和属性。`has-a` 关系指的是这样的关系：手机拥有CPU。MobilePhone has a CPU

```python
#组合测试
class MobilePhone:
    def __init__(self,cpu,screen):
        self.cpu = cpu
        self.screen = screen
class CPU:
    def calculate(self):
        print("计算，算个12345")
class Screen:
    def show(self):
        print("显示一个好看的画面，亮瞎你的钛合金大眼")
c = CPU()
s = Screen()
m = MobilePhone(c,s)
m.cpu.calculate()       #通过组合，我们也能调用cpu对象的方法。相当于手机对象间接拥有了“cpu的方法”
```

- **精讲**：软件工程有一条著名原则：**“组合优于继承（Composition over Inheritance）”**！
- **ROS 2 / `patrol_bot` 架构对照**：`PatrolOrchestratorNode` **is-a** `Node`（用继承），但它 **has-a** 状态机 `PatrolFSM`、**has-a** 运动学模块（用组合）！把核心算法拆成无 ROS 2 依赖的独立类再“组合”进 `Node`，就能直接用 `pytest` 脱离 Gazebo 做单元测试！

---

## 第 29 页

> 原文：运算结果：  
> 实时效果反馈  
> 1. 如下关于组合和继承，说法错误的是：  
> A 继承可以实现代码复用；组合不能实现代码复用。  
> B 组合的核心是“将父类对象作为子类的属性”  
> C `is-a` 关系，我们可以使用“继承”  
> D `has-a` 关系，我们可以使用“组合”  
> 答案 1=>A  
> 设计模式_工厂模式实现

（接第 28 页末行及输出：）
```python
m.screen.show()
```

```text
计算，算个12345
显示一个好看的画面，亮瞎你的钛合金大眼
```

- **精讲**：组合当然能实现代码复用，而且耦合度更低、更好替换组件（比如仿真传感器 ↔ 真实传感器）。

---

## 第 30 页

> 原文：设计模式是面向对象语言特有的内容，是我们在面临某一类问题时候固定的做法，设计模式有很多种，比较流行的是：GOF（Goup Of Four）23种设计模式。当然，我们没有必要全部学习，学习几个常用的即可。  
> 对于初学者，我们学习两个最常用的模式：工厂模式和单例模式。  
> 工厂模式实现了创建者和调用者的分离，使用专门的工厂类将选择实现类、创建对象进行统一的管理和控制。

- **精讲**：*拼写纠错*：原文 `Goup Of Four` 应为 **Gang of Four（四人帮，简称 GoF）**。工厂模式在 ROS 2 配置驱动开发中特别实用：根据 YAML 参数 `mode: "mock" | "sim" | "real"` 统一返回对应的硬件适配器实例。

---

## 第 31 页

> 原文：运行结果：

```python
#工厂模式
class CarFactory:
    def createCar(self,brand):
        if brand == "奔驰":
            return Benz()
        elif brand == "宝马":
            return BMW()
        elif brand == '比亚迪':
            return BYD()
        else:
            return "未知品牌，无法创建"
class Benz:
    pass
class BMW:
    pass
class BYD:
    pass
factory = CarFactory()
c1 = factory.createCar("奔驰")
c2 = factory.createCar("宝马")
print(c1)
print(c2)
```

- **精讲**：调用方只认识 `factory.createCar(brand)`，不用自己 `if/else` 去 `new` 一堆子类。实际工程里遇到未知类型建议 `raise ValueError(f"未知品牌: {brand}")`，而不是返回字符串（否则调用方误当成对象使用会报莫名其妙的 `AttributeError`）。输出在第 32 页。

---

## 第 32 页

> 原文：设计模式_单例模式实现  
> 单例模式（Singleton Pattern）的核心作用是确保一个类只有一个实例，并且提供一个访问该实例的全局访问点。  
> 单例模式只生成一个实例对象，减少了对系统资源的开销。当一个对象的产生需要比较多的资源，如读取配置文件、产生其他依赖对象时，可以产生一个“单例对象”，然后永久驻留内存中，从而极大的降低开销。  
> ⚠ 单例模式有多种实现的方式，我们这里推荐重写 `__new__()` 的方法。

（第 31 页输出：）
```text
<__main__.Benz object at 0x021C5770>
<__main__.BMW object at 0x021C5790>
```

```python
#单例模式
class MySingleton:
    __obj = None
    __init_flag = True
    def __new__(cls, *args, **kwargs):
        if cls.__obj == None:
```

- **精讲**：*风格与并发提醒*：(1) `if cls.__obj == None:` 应改写为 `if cls.__obj is None:`；(2) Python 中其实最简单、天然线程安全的单例往往是**模块级对象**（因为模块首次 `import` 后会缓存在 `sys.modules` 中）；(3) 若在 ROS 2 多线程执行器下用 `__new__` 写单例，需加 `threading.Lock()` 防竞态。代码接第 33 页。

---

## 第 33 页

> 原文：运算结果：  
> 工厂和单例模式结合

（接第 32 页代码及输出：）
```python
            cls.__obj = object.__new__(cls)
        return cls.__obj
    def __init__(self,name):
        if MySingleton.__init_flag:
            print("init....")
            self.name = name
            MySingleton.__init_flag = False
a = MySingleton("aa")
print(a)
b = MySingleton("bb")
print(b)
```

```text
init....
<__main__.MySingleton object at 0x01E15610>
<__main__.MySingleton object at 0x01E15610>
```

- **精讲**：注意为什么需要 `__init_flag`：因为每次写 `MySingleton("bb")` 时，Python 都会先调 `__new__`（返回旧对象），再**自动再调一次 `__init__`**！没有标志位的话 `a.name` 会被 `"bb"` 覆盖掉。同时可以看到 `a` 和 `b` 内存地址完全相同。

---

## 第 34 页

> 原文：设计模式称之为“模式”，就是一些固定的套路。我们很容易用到其他场景上，比如前面讲的工厂模式，我们需要将工厂类定义成“单例”，只需要简单的套用即可实现：

```python
#测试工厂模式和单例模式的整合使用
class CarFactory:
    __obj = None           #类属性
    __init_flag = True
    def create_car(self,brand):
        if brand =="奔驰":
            return Benz()
        elif brand =="宝马":
            return BMW()
        elif brand == "比亚迪":
            return BYD()
        else:
            return "未知品牌，无法创建"
    def __new__(cls, *args, **kwargs):
```

- **精讲**：代码延续至第 35 页。

---

## 第 35 页

> 原文：运算结果：

（接第 34 页代码：）
```python
        if cls.__obj ==None:
            cls.__obj = object.__new__(cls)
        return cls.__obj
    def __init__(self):
        if CarFactory.__init_flag:
            print("init CarFactory....")
            CarFactory.__init_flag = False
class Benz:
    pass
class BMW:
    pass
class BYD:
    pass
factory = CarFactory()
c1 = factory.create_car("奔驰")
c2 = factory.create_car("比亚迪")
print(c1)
print(c2)
factory2 = CarFactory()
print(factory)
print(factory2)
```

- **精讲**：`factory` 和 `factory2` 指向同一个工厂实例，`c1` 和 `c2` 则是两次生产出的不同车辆实例。输出见第 36 页。

---

## 第 36 页

> 原文：实操作业  
> 1 如下代码测试对象的浅拷贝、深拷贝，请绘制出内存示意图。

（第 35 页输出：）
```text
init CarFactory....
<__main__.Benz object at 0x01E36E90>
<__main__.BYD object at 0x01E36C30>
<__main__.CarFactory object at 0x01E36730>
<__main__.CarFactory object at 0x01E36730>
```

```python
#测试对象的引用赋值、浅拷贝、深拷贝
import copy
class MobilePhone:
    def __init__(self,cpu,screen):
        self.cpu = cpu
        self.screen = screen
class CPU:
    def calculate(self):
        print("计算，算个12345")
        print("CPU对象:",self)
class Screen:
    def show(self):
        print("显示一个好看的画面，亮瞎你的钛合金大眼")
        print("屏幕对象：",self)
```

- **精讲**：`factory` 和 `factory2` 地址都是 `0x01E36730`，验证单例生效。作业 1 代码延续至第 37 页。

---

## 第 37 页

> 原文：2 定义发动机类Motor、底盘类Chassis、座椅类Seat，车辆外壳类Shell，并使用组合关系定义汽车类。其他要求如下：定义汽车的run()方法，里面需要调用Motor类的work()方法，也需要调用座椅类Seat的work()方法，也需要调用底盘类Chassis的work()方法  
> 3 使用工厂模式、单例模式实现如下需求：  
> (1) 电脑工厂类ComputerFactory用于生产电脑Computer。工厂类使用单例模式，也就是说只能有一个工厂对象。  
> (2) 工厂类中可以生产各种品牌的电脑：联想、华硕、神舟

（接第 36 页作业 1 代码：）
```python
c = CPU()
s = Screen()
m = MobilePhone(c,s)
m.cpu.calculate()
n = m               #两个变量，但是指向了同一个对象
print(m,n)
m2 = copy.copy(m)   #m2是新拷贝的另一个手机对象
print(m,m2)
m.cpu.calculate()
m2.cpu.calculate()   #m2和m拥有了一样的cpu对象和screen对象
m3 = copy.deepcopy(m)
m3.cpu.calculate()      #m3和m拥有不一样的cpu对象和screen对象
```

- **精讲**：第 2 题练习组合关系——恰好和 ROS 2 里“一个 `Robot` 组合底盘驱动、雷达、IMU、相机子模块”完全同构！第 3 题要求续见第 38 页。

---

## 第 38 页

> 原文：(3) 各种品牌的电脑使用继承实现：  
> (4) 父类是Computer类，定义了calculate方法  
> (5) 各品牌电脑类需要重写父类的calculate方法  
> 4 定义一个Employee雇员类，要求如下：  
> (1) 属性有：id、name、salary  
> (2) 运算符重载+：实现两个对象相加时，默认返回他们的薪水和  
> (3) 构造方法要求：输入name、salary，不输入id。id采用自增的方式，从1000开始自增，第一个新增对象是1001，第二个新增对象是1002。  
> (4) 根据salary属性，使用`@property`设置属性的get和set方法。set方法要求输入：1000-50000范围的数字。

- **精讲**：第 4 题综合了本章和第 07 篇全部核心知识点：类属性 `_next_id = 1000` 实现自增、`__add__` 重载 `+`、`@property` + `@salary.setter` 做范围校验（注意：建议在 `__init__` 里写 `self.salary = salary` 这样初始化时也会自动走校验逻辑！）。

---

## 本篇速查表

| 主题 | 核心语法 / 工具 | 避坑提醒 / ROS 2 对照 |
| --- | --- | --- |
| 继承与 `super()` | `class Child(Parent):` + `super().__init__(...)` | 重写 `__init__` 必须手动调 `super().__init__('node_name')` |
| 根类与自省 | `object`、`dir(obj)`、`__dict__`、`__mro__`、`__bases__` | 大小写敏感，必须是小写 `object`；`__base__`/`__mro__` 无空格 |
| 重写与多态 | 重写 `__str__`、业务方法 | `__str__` 必须返回 `str` 且避免副作用；适配仿真/实物统一接口 |
| 运算符重载 | `__add__`、`__sub__`、`__eq__`、`__len__` 等 | 类型不匹配建议抛 `TypeError` 或返回 `NotImplemented` |
| 浅拷贝 vs 深拷贝 | `copy.copy()` vs `copy.deepcopy()` | 嵌套字典/航点列表修改前用 `deepcopy` 防污染 |
| 组合 vs 继承 | `is-a` 用继承，`has-a` 用组合 | **组合优于继承**：`rclpy` 节点组合纯 Python 算法核心，便于 `pytest` |
| 工厂与单例 | `create_x(kind)` / `__new__` 或模块级实例 | `__new__` 单例注意 `is None` 与重复触发 `__init__`、多线程加锁 |

- **关联跳转**：[返回总索引](../00_PDF逐句精读总索引.md) ｜ 上一篇：[Python 07｜面向对象基础](./python_07_面向对象基础_精读.md) ｜ 下一篇：[Python 09｜Anaconda开发环境](./python_09_Anaconda开发环境_精读.md)
