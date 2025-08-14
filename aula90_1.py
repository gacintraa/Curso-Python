# Iterables e Iterators em python

iterable = ['Eu', 'Tenho', '__iter__']

# iterator = iterable.__iter__() # tem __iter__ e __next__
iterator = iter(iterable) # mesma coisa que o de cima
# O Iterator só sabe o próximo valor, nunca outro 

print(next(iterator))
print(next(iterator))
print(next(iterator))
print(next(iterator))