
sting = 'Gabriel' # ese valor é uma instância da classe str

try: 
    print('Linha 1'[1000])
except ZeroDivisionError:
    print('Dividiu por 0')
except (NameError, IndexError) as error: # error recebe a instancia do erro
    print('Nome não definido + IndexError')
    print('MSG:', error)
    print('Nome:', error.__class__.__name__)
